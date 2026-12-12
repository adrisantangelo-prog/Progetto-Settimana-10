import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Container, Row, Col, ListGroup, Alert } from "react-bootstrap";
import SearchForm from "../components/SearchForm";
import FavoriteCard from "../components/FavoriteCard";
import AddCityModal from "../components/AddCityModal";
import SearchHistory from "../components/SearchHistory";
import { searchCity } from "../api/weather";
import { loadFavorites, saveFavorites, sameCity } from "../utils/favorites";
import { loadHistory, removeFromHistory, clearHistory } from "../utils/history";

export default function Home() {
  const [favorites, setFavorites] = useState(loadFavorites);
  const [history, setHistory] = useState(loadHistory);
  const [showAdd, setShowAdd] = useState(false);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const updateFavorites = (list) => {
    setFavorites(list);
    saveFavorites(list);
  };

  const addCity = (c) =>
    updateFavorites([
      ...favorites,
      { name: c.name, country: c.country, lat: c.lat, lon: c.lon },
    ]);

  const removeCity = (c) => updateFavorites(favorites.filter((f) => !sameCity(f, c)));

  const handleSearch = async (query) => {
    setLoading(true);
    setError("");
    try {
      const data = await searchCity(query);
      if (data.length === 0) setError("Nessuna città trovata.");
      setResults(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const goToCity = (c) =>
    navigate(`/dettaglio/${c.lat}/${c.lon}?name=${encodeURIComponent(c.name)}`);

  return (
    <div className="home-bg">
      <Container className="py-5">
        {/* HERO + RICERCA */}
        <div className="text-center mb-5 mx-auto" style={{ maxWidth: 600 }}>
          <h1 className="mb-2">Che tempo fa nel mondo?</h1>
          <p className="opacity-75 mb-4">
            Cerca una città o scegline una dai tuoi preferiti
          </p>
          <SearchForm onSearch={handleSearch} loading={loading} />
          {error && <Alert variant="danger">{error}</Alert>}
          <ListGroup className="text-start search-results">
            {results.map((c) => (
              <ListGroup.Item action key={`${c.lat}-${c.lon}`} onClick={() => goToCity(c)}>
                {c.name}
                {c.state ? `, ${c.state}` : ""} ({c.country})
              </ListGroup.Item>
            ))}
          </ListGroup>
        </div>

        {/* CRONOLOGIA */}
        <SearchHistory
          history={history}
          onOpen={goToCity}
          onRemove={(c) => setHistory(removeFromHistory(c))}
          onClear={() => setHistory(clearHistory())}
        />

        {/* PREFERITI */}
        <h3 className="fw-semibold mb-3">⭐ Le mie città</h3>
        <Row xs={1} sm={2} lg={3} className="g-4">
          {favorites.map((city) => (
            <Col key={`${city.lat}-${city.lon}`}>
              <FavoriteCard city={city} onRemove={removeCity} />
            </Col>
          ))}
          <Col>
            <button className="add-card" onClick={() => setShowAdd(true)}>
              + Aggiungi città
            </button>
          </Col>
        </Row>
      </Container>

      <AddCityModal
        show={showAdd}
        onHide={() => setShowAdd(false)}
        onAdd={addCity}
        favorites={favorites}
      />
    </div>
  );
}