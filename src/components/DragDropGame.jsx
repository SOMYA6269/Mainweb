import { useRef, useState } from 'react'

const COLORS = ['#7d00ff', '#00e5ff', '#ff3b81', '#ffd166', '#10b981']
const ITEMS = [
  { id: 'inv', emoji: '📦', label: 'Inventory' },
  { id: 'bill', emoji: '🧾', label: 'Billing' },
  { id: 'chart', emoji: '📊', label: 'Analytics' },
  { id: 'cart', emoji: '🛒', label: 'Orders' },
  { id: 'robot', emoji: '🤖', label: 'AI' },
]

export default function DragDropGame() {
  const [message, setMessage] = useState('Drag an item and drop into the zone')
  const [balloons, setBalloons] = useState([])
  const dropRef = useRef(null)

  const onDragStart = (e, item) => {
    e.dataTransfer.setData('text/plain', JSON.stringify(item))
    e.dataTransfer.effectAllowed = 'move'
  }

  const onDragOver = (e) => {
    e.preventDefault()
    if (dropRef.current) dropRef.current.classList.add('dropzone-hover')
  }

  const onDragLeave = () => {
    if (dropRef.current) dropRef.current.classList.remove('dropzone-hover')
  }

  const onDrop = (e) => {
    e.preventDefault()
    const data = e.dataTransfer.getData('text/plain')
    try {
      const item = JSON.parse(data)
      const color = COLORS[Math.floor(Math.random() * COLORS.length)]
      setMessage(`Drag & Drop — welcome to Drag & Drop • Dropped: ${item.label}`)
      // spawn a balloon that rises then pops
      const id = Date.now() + Math.random()
      setBalloons((prev) => [...prev, { id, color, pop: false }])
      // trigger pop after rise
      setTimeout(() => {
        setBalloons((prev) => prev.map(b => b.id === id ? { ...b, pop: true } : b))
      }, 620)
      // remove balloon after pop finishes
      setTimeout(() => {
        setBalloons((prev) => prev.filter(b => b.id !== id))
      }, 1200)
    } catch {}
    onDragLeave()
  }

  return (
    <div className="dd-game soft-card drop-in" style={{ padding: '1rem' }}>
      <div className="dd-grid">
        <div className="dd-palette">
          {ITEMS.map((it) => (
            <button
              key={it.id}
              className="dd-item lift-hover"
              draggable
              onDragStart={(e) => onDragStart(e, it)}
              aria-label={`Drag ${it.label}`}
            >
              <span className="emoji" aria-hidden>{it.emoji}</span>
              <span className="label">{it.label}</span>
            </button>
          ))}
        </div>
        <div
          ref={dropRef}
          className="dd-dropzone tilt-hover trail"
          onDragOver={onDragOver}
          onDragLeave={onDragLeave}
          onDrop={onDrop}
        >
          {balloons.map(b => (
            <div key={b.id} className={`dd-balloon ${b.pop ? 'pop' : 'rise'}`} style={{ '--balloon-color': b.color }} />
          ))}
          <div className="dd-hint">Drop here to rotate & blast</div>
          <div className="dd-message">{message}</div>
        </div>
      </div>
    </div>
  )
}
