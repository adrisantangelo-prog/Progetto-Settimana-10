import { timeAgo } from "../utils/history";

export default function SearchHistory({ history, onOpen, onRemove, onClear }) {
  if (history.length === 0) return null;

  return (
    <section className="mb-5">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3 className="fw-semibold mb-0">🕘 Cercate di recente</h3>
        <button className="btn btn-link text-white-50 p-0" onClick={onClear}>
          Cancella tutto
        </button>
      </div>

      <div className="history-list">
        {history.map((c) => (
          <div
            key={`${c.lat}-${c.lon}`}
            className="history-item"
            role="button"
            onClick={() => onOpen(c)}
          >
            <div>
              <strong>{c.name}</strong> <span className="opacity-75">{c.country}</span>
              <div className="small opacity-75">{timeAgo(c.date)}</div>
            </div>
            <button
              className="history-remove"
              title="Rimuovi"
              onClick={(e) => {
                e.stopPropagation();
                onRemove(c);
              }}
            >
              ✕
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}