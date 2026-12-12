import { useState } from "react";
import { Form, Button, Spinner } from "react-bootstrap";

export default function SearchForm({ onSearch, loading }) {
  const [query, setQuery] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) onSearch(query.trim());
  };

  return (
    <Form onSubmit={handleSubmit} className="d-flex gap-2 mb-3">
      <Form.Control
        placeholder="Cerca una città..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <Button type="submit" variant="warning" disabled={loading}>
        {loading ? <Spinner size="sm" /> : "Cerca"}
      </Button>
    </Form>
  );
}