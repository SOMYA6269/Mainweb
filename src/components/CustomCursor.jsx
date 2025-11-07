import { useEffect, useState } from 'react'
import './CustomCursor.css'

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [hovered, setHovered] = useState(false)
  const [hoverType, setHoverType] = useState('default')

  useEffect(() => {
    const updateCursor = (e) => {
      setPosition({ x: e.clientX, y: e.clientY })
    }

    const handleMouseEnter = (e) => {
      const target = e.target
      
      // Check if element is interactive
      if (target.tagName === 'A' || 
          target.tagName === 'BUTTON' || 
          target.closest('a') || 
          target.closest('button') ||
          target.closest('.nav-link') ||
          target.closest('.btn-primary') ||
          target.closest('.btn-secondary') ||
          target.closest('.video-thumbnail-wrapper') ||
          target.closest('.card') ||
          target.closest('[data-cursor-hover]')) {
        setHovered(true)
        setHoverType('interactive')
      } else {
        setHovered(false)
        setHoverType('default')
      }
    }

    window.addEventListener('mousemove', updateCursor)
    document.addEventListener('mouseenter', handleMouseEnter, true)
    document.addEventListener('mouseover', handleMouseEnter, true)

    return () => {
      window.removeEventListener('mousemove', updateCursor)
      document.removeEventListener('mouseenter', handleMouseEnter, true)
      document.removeEventListener('mouseover', handleMouseEnter, true)
    }
  }, [])

  return (
    <>
      <div 
        className={`custom-cursor ${hovered ? 'hovered' : ''} ${hoverType}`}
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
        }}
      />
      <div 
        className={`custom-cursor-dot ${hovered ? 'hovered' : ''}`}
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
        }}
      />
    </>
  )
}



