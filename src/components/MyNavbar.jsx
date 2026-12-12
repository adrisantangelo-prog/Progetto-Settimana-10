import { Navbar, Container } from "react-bootstrap";
import { Link } from "react-router-dom";

export default function MyNavbar() {
  return (
    <Navbar variant="dark" sticky="top" className="navbar-glass">
      <Container>
        <Navbar.Brand as={Link} to="/">
          🌤️ EpiMeteo
        </Navbar.Brand>
      </Container>
    </Navbar>
  );
}