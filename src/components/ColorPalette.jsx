import { useMemo } from 'react'

export default function ColorPalette() {
  const swatches = useMemo(() => (
    [
      { id: 'purple', color: '#7d00ff', label: 'Purple' },
    ]
  ), [])

  const onDragStart = (e, color) => {
    e.dataTransfer.setData('text/drag-color', color)
    e.dataTransfer.effectAllowed = 'copyMove'
  }

  return (
    <div className="color-palette" aria-label="Drag color to sections">
      {swatches.map(s => (
        <button
          key={s.id}
          className="swatch"
          style={{ background: s.color }}
          draggable
          onDragStart={(e) => onDragStart(e, s.color)}
          title={`Drag ${s.label}`}
          aria-label={`Drag ${s.label}`}
        />
      ))}
    </div>
  )
}
