import { useState } from "react";
import { Modal, ListGroup, Button, Alert } from "react-bootstrap";
import SearchForm from "./SearchForm";
import { searchCity } from "../api/weather";
import { sameCity } from "../utils/favorites";

export default function AddCityModal({ show, onHide, onAdd, favorites }) {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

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

  const close = () => {
    setResults([]);
    setError("");
    onHide();
  };

  return (
    <Modal show={show} onHide={close} centered>
      <Modal.Header closeButton>
        <Modal.Title>Aggiungi città</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <SearchForm onSearch={handleSearch} loading={loading} />
        {error && <Alert variant="danger">{error}</Alert>}

        <ListGroup>
          {results.map((c) => {
            const already = favorites.some((f) => sameCity(f, c));
            return (
              <ListGroup.Item
                key={`${c.lat}-${c.lon}`}
                className="d-flex justify-content-between align-items-center"
              >
                <span>
                  {c.name}
                  {c.state ? `, ${c.state}` : ""} ({c.country})
                </span>
                <Button
                  size="sm"
                  variant={already ? "outline-secondary" : "warning"}
                  disabled={already}
                  onClick={() => {
                    onAdd(c);
                    close();
                  }}
                >
                  {already ? "✓ Già presente" : "+ Aggiungi"}
                </Button>
              </ListGroup.Item>
            );
          })}
        </ListGroup>
      </Modal.Body>
    </Modal>
  );
}