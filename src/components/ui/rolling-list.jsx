export function RollingTextItem({ item, isSelected = false, onSelect }) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={isSelected}
      className={`rolling-item ${isSelected ? 'is-selected' : ''}`}
      onClick={() => onSelect?.(item)}
    >
      <div className="rolling-text-window">
        <div className="rolling-text-track">
          <div className="rolling-text-face">
            <span className="rolling-title">{item.title}</span>
          </div>
          <div className="rolling-text-face is-italic">
            <span className="rolling-title is-italic">{item.title}</span>
          </div>
        </div>
      </div>

      <span className="rolling-meta">
        <span className="rolling-category">{item.category}</span>
        {item.status ? <span className="rolling-status">{item.status}</span> : null}
      </span>

      <div className="rolling-image-reveal" aria-hidden="true">
        <img src={item.src} alt={item.alt || item.title} loading="lazy" />
      </div>
    </button>
  )
}

export function RollingTextList({ items = [], selectedId, onSelect }) {
  return (
    <div className="rolling-list" role="tablist" aria-label="Projects list">
      {items.map((item) => (
        <RollingTextItem
          key={item.id}
          item={item}
          isSelected={item.id === selectedId}
          onSelect={onSelect}
        />
      ))}
    </div>
  )
}
