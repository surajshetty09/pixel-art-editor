import './ColorPalette.css'

const PALETTE = [
  '#000000', '#ffffff', '#ff0000', '#00cc00', '#0055ff',
  '#ffff00', '#ff00cc', '#00ffff', '#ff8800', '#8800ff',
  '#ff4488', '#00ff99', '#883300', '#003388', '#336600',
  '#660033', '#cccccc', '#666666', '#333333', '#ffcccc',
  '#ccffcc', '#ccccff', '#ffeecc', '#ddccff', '#ccffee',
  '#ff6666', '#66bb66', '#6688ff', '#ffcc44', '#cc66ff',
]

export default function ColorPalette({ currentColor, onColorSelect }) {
  return (
    <div className="color-palette">
      <h3>Palette</h3>
      <div className="swatches">
        {PALETTE.map(color => (
          <button
            key={color}
            className={`swatch ${currentColor === color ? 'selected' : ''}`}
            style={{ backgroundColor: color }}
            onClick={() => onColorSelect(color)}
            title={color}
            aria-label={color}
          />
        ))}
      </div>

      <div className="custom-row">
        <label htmlFor="custom-color">Custom</label>
        <input
          id="custom-color"
          type="color"
          value={currentColor}
          onChange={e => onColorSelect(e.target.value)}
        />
      </div>

      <div className="active-color" style={{ backgroundColor: currentColor }}>
        <span className="color-hex">{currentColor}</span>
      </div>
    </div>
  )
}
