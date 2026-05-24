import './Toolbar.css'

const TOOLS = [
  { id: 'draw', icon: '✏️', label: 'Draw (B)' },
  { id: 'erase', icon: '⌫', label: 'Erase (E)' },
  { id: 'fill', icon: '🪣', label: 'Fill (F)' },
]

const SIZES = [8, 16, 32, 48]

export default function Toolbar({
  tool, setTool,
  gridSize, onGridSizeChange,
  onUndo, onRedo, canUndo, canRedo,
  onClear, onExport,
  showGrid, onToggleGrid,
}) {
  return (
    <div className="toolbar">
      <section>
        <h3>Tools</h3>
        <div className="tool-group">
          {TOOLS.map(t => (
            <button
              key={t.id}
              title={t.label}
              className={`tool-btn ${tool === t.id ? 'active' : ''}`}
              onClick={() => setTool(t.id)}
            >
              {t.icon}
            </button>
          ))}
        </div>
      </section>

      <section>
        <h3>History</h3>
        <div className="tool-group">
          <button className="tool-btn" onClick={onUndo} disabled={!canUndo} title="Undo (Ctrl+Z)">↩</button>
          <button className="tool-btn" onClick={onRedo} disabled={!canRedo} title="Redo (Ctrl+Y)">↪</button>
        </div>
      </section>

      <section>
        <h3>Canvas Size</h3>
        <div className="size-grid">
          {SIZES.map(s => (
            <button
              key={s}
              className={`size-btn ${gridSize === s ? 'active' : ''}`}
              onClick={() => onGridSizeChange(s)}
              title={`${s}×${s} grid (clears canvas)`}
            >
              {s}×{s}
            </button>
          ))}
        </div>
      </section>

      <section>
        <h3>View</h3>
        <button
          className={`action-btn grid-btn ${showGrid ? 'active' : ''}`}
          onClick={onToggleGrid}
          title="Toggle grid lines (G)"
        >
          {showGrid ? '▦ Hide Grid' : '▦ Show Grid'}
        </button>
      </section>

      <section>
        <button className="action-btn clear-btn" onClick={onClear}>Clear Canvas</button>
        <button className="action-btn export-btn" onClick={onExport}>Export PNG</button>
      </section>
    </div>
  )
}
