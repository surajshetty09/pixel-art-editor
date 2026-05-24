import { useState, useCallback, useEffect, useRef } from 'react'
import PixelCanvas from './components/PixelCanvas'
import Toolbar from './components/Toolbar'
import ColorPalette from './components/ColorPalette'
import './App.css'

const DEFAULT_SIZE = 16

const createGrid = (size) =>
  Array.from({ length: size }, () => Array(size).fill('#ffffff'))

export default function App() {
  const [gridSize, setGridSize] = useState(DEFAULT_SIZE)
  const [grid, setGrid] = useState(() => createGrid(DEFAULT_SIZE))
  const [currentColor, setCurrentColor] = useState('#000000')
  const [tool, setTool] = useState('draw')
  const [showGrid, setShowGrid] = useState(true)
  const [history, setHistory] = useState([])
  const [future, setFuture] = useState([])
  const gridRef = useRef(grid)
  gridRef.current = grid

  const pushHistory = useCallback((prevGrid) => {
    setHistory(h => [...h.slice(-49), prevGrid])
    setFuture([])
  }, [])

  const undo = useCallback(() => {
    setHistory(h => {
      if (!h.length) return h
      const prev = h[h.length - 1]
      setFuture(f => [gridRef.current, ...f])
      setGrid(prev)
      return h.slice(0, -1)
    })
  }, [])

  const redo = useCallback(() => {
    setFuture(f => {
      if (!f.length) return f
      const next = f[0]
      setHistory(h => [...h, gridRef.current])
      setGrid(next)
      return f.slice(1)
    })
  }, [])

  const clearCanvas = useCallback(() => {
    pushHistory(gridRef.current)
    setGrid(createGrid(gridSize))
  }, [gridSize, pushHistory])

  const changeGridSize = useCallback((size) => {
    setGridSize(size)
    setGrid(createGrid(size))
    setHistory([])
    setFuture([])
  }, [])

  const exportPNG = useCallback(() => {
    const scale = Math.max(8, Math.floor(512 / gridSize))
    const canvas = document.createElement('canvas')
    canvas.width = gridSize * scale
    canvas.height = gridSize * scale
    const ctx = canvas.getContext('2d')
    gridRef.current.forEach((row, r) => {
      row.forEach((color, c) => {
        ctx.fillStyle = color
        ctx.fillRect(c * scale, r * scale, scale, scale)
      })
    })
    const link = document.createElement('a')
    link.download = 'pixel-art.png'
    link.href = canvas.toDataURL()
    link.click()
  }, [gridSize])

  useEffect(() => {
    const handleKey = (e) => {
      if (e.target.tagName === 'INPUT') return
      const ctrl = e.ctrlKey || e.metaKey
      if (ctrl && e.key === 'z') { e.preventDefault(); undo() }
      else if (ctrl && (e.key === 'y' || (e.shiftKey && e.key === 'z'))) { e.preventDefault(); redo() }
      else if (e.key === 'b' || e.key === 'B') setTool('draw')
      else if (e.key === 'e' || e.key === 'E') setTool('erase')
      else if (e.key === 'f' || e.key === 'F') setTool('fill')
      else if (e.key === 'g' || e.key === 'G') setShowGrid(v => !v)
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [undo, redo])

  return (
    <div className="app">
      <header className="app-header">
        <h1>Pixel Art Editor</h1>
        <span className="shortcuts-hint">B=Draw · E=Erase · F=Fill · G=Grid · Ctrl+Z/Y=Undo/Redo</span>
      </header>
      <div className="app-body">
        <aside className="sidebar">
          <Toolbar
            tool={tool}
            setTool={setTool}
            gridSize={gridSize}
            onGridSizeChange={changeGridSize}
            onUndo={undo}
            onRedo={redo}
            onClear={clearCanvas}
            onExport={exportPNG}
            canUndo={history.length > 0}
            canRedo={future.length > 0}
            showGrid={showGrid}
            onToggleGrid={() => setShowGrid(v => !v)}
          />
          <ColorPalette
            currentColor={currentColor}
            onColorSelect={setCurrentColor}
          />
        </aside>
        <main className="canvas-area">
          <PixelCanvas
            grid={grid}
            setGrid={setGrid}
            currentColor={currentColor}
            tool={tool}
            showGrid={showGrid}
            onBeforeChange={pushHistory}
            gridRef={gridRef}
          />
        </main>
      </div>
    </div>
  )
}
