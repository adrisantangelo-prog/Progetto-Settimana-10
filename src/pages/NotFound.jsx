import { Container, Alert } from "react-bootstrap";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <Container className="py-5">
      <Alert variant="danger">
        <p>Pagina non trovata.</p>
        <Link to="/">Torna al meteo</Link>
      </Alert>
    </Container>
  );
}