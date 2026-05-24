import { useState, useCallback, useRef } from 'react'
import './PixelCanvas.css'

function floodFill(grid, row, col, fillColor) {
  const targetColor = grid[row][col]
  if (targetColor === fillColor) return grid
  const newGrid = grid.map(r => [...r])
  const stack = [[row, col]]
  while (stack.length) {
    const [r, c] = stack.pop()
    if (r < 0 || r >= newGrid.length || c < 0 || c >= newGrid[0].length) continue
    if (newGrid[r][c] !== targetColor) continue
    newGrid[r][c] = fillColor
    stack.push([r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1])
  }
  return newGrid
}

export default function PixelCanvas({ grid, setGrid, currentColor, tool, showGrid, onBeforeChange, gridRef }) {
  const [isDrawing, setIsDrawing] = useState(false)
  const lastCell = useRef(null)

  const paintCell = useCallback((row, col) => {
    const key = `${row},${col}`
    if (lastCell.current === key) return
    lastCell.current = key
    const color = tool === 'erase' ? '#ffffff' : currentColor
    setGrid(prev => {
      if (prev[row][col] === color) return prev
      const next = prev.map(r => [...r])
      next[row][col] = color
      return next
    })
  }, [tool, currentColor, setGrid])

  const handleMouseDown = useCallback((row, col, e) => {
    e.preventDefault()
    onBeforeChange(gridRef.current)
    if (tool === 'fill') {
      setGrid(prev => floodFill(prev, row, col, currentColor))
    } else {
      setIsDrawing(true)
      lastCell.current = null
      paintCell(row, col)
    }
  }, [tool, currentColor, paintCell, onBeforeChange, setGrid, gridRef])

  const handleMouseEnter = useCallback((row, col) => {
    if (!isDrawing) return
    paintCell(row, col)
  }, [isDrawing, paintCell])

  const stopDrawing = useCallback(() => {
    setIsDrawing(false)
    lastCell.current = null
  }, [])

  return (
    <div
      className={`pixel-canvas ${showGrid ? 'show-grid' : ''}`}
      style={{ '--cols': grid[0].length, '--rows': grid.length }}
      onMouseUp={stopDrawing}
      onMouseLeave={stopDrawing}
    >
      {grid.map((row, r) =>
        row.map((color, c) => (
          <div
            key={`${r}-${c}`}
            className="pixel-cell"
            style={{ backgroundColor: color }}
            onMouseDown={(e) => handleMouseDown(r, c, e)}
            onMouseEnter={() => handleMouseEnter(r, c)}
          />
        ))
      )}
    </div>
  )
}
