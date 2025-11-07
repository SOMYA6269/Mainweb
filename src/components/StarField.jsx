import { useEffect, useRef } from 'react'
import { useTheme } from '../contexts/ThemeContext'
import './StarField.css'

export default function StarField() {
  const canvasRef = useRef(null)
  const { theme } = useTheme()
  const animationRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    let stars = []
    const starCount = 200

    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resizeCanvas()
    window.addEventListener('resize', resizeCanvas)

    // Create stars
    class Star {
      constructor() {
        this.reset()
      }

      reset() {
        this.x = Math.random() * canvas.width
        this.y = Math.random() * canvas.height
        this.z = Math.random() * 2000 + 500
        this.size = Math.random() * 2 + 0.5
        this.speed = Math.random() * 0.3 + 0.05
        this.opacity = Math.random() * 0.4 + 0.5
        this.twinkleSpeed = Math.random() * 0.015 + 0.005
        this.twinkleDirection = Math.random() > 0.5 ? 1 : -1
      }

      update() {
        this.z -= this.speed
        if (this.z <= 0) {
          this.z = 2500
          this.x = Math.random() * canvas.width
          this.y = Math.random() * canvas.height
        }

        // Twinkling effect
        this.opacity += this.twinkleSpeed * this.twinkleDirection
        if (this.opacity >= 0.9 || this.opacity <= 0.2) {
          this.twinkleDirection *= -1
        }
        this.opacity = Math.max(0.2, Math.min(0.9, this.opacity))
      }

      draw() {
        const x = (this.x - canvas.width / 2) * (1000 / this.z) + canvas.width / 2
        const y = (this.y - canvas.height / 2) * (1000 / this.z) + canvas.height / 2

        if (x < -50 || x > canvas.width + 50 || y < -50 || y > canvas.height + 50) {
          this.reset()
          return
        }

        const scale = 1000 / this.z
        const size = this.size * scale * 0.8

        ctx.save()
        ctx.beginPath()
        ctx.arc(x, y, size, 0, Math.PI * 2)
        
        // Use purple tint in dark mode, subtle purple in light mode - Made more visible
        if (theme === 'dark') {
          ctx.fillStyle = `rgba(125, 0, 255, ${this.opacity * 0.9})`
          ctx.shadowBlur = size * 5
          ctx.shadowColor = 'rgba(125, 0, 255, 0.8)'
        } else {
          ctx.fillStyle = `rgba(125, 0, 255, ${this.opacity * 0.35})`
          ctx.shadowBlur = size * 3
          ctx.shadowColor = 'rgba(125, 0, 255, 0.5)'
        }
        
        ctx.fill()
        ctx.restore()
      }
    }

    // Initialize stars with staggered positions
    for (let i = 0; i < starCount; i++) {
      const star = new Star()
      star.z = Math.random() * 2000 + 500 // Start at different depths
      stars.push(star)
    }

    // Animation loop
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      
      // Draw background gradient (subtle)
      if (theme === 'dark') {
        const gradient = ctx.createRadialGradient(
          canvas.width / 2,
          canvas.height / 2,
          0,
          canvas.width / 2,
          canvas.height / 2,
          canvas.width
        )
        gradient.addColorStop(0, 'rgba(125, 0, 255, 0.03)')
        gradient.addColorStop(1, 'rgba(0, 0, 0, 0)')
        ctx.fillStyle = gradient
        ctx.fillRect(0, 0, canvas.width, canvas.height)
      }

      stars.forEach(star => {
        star.update()
        star.draw()
      })

      animationRef.current = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener('resize', resizeCanvas)
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [theme])

  return <canvas ref={canvasRef} className="starfield-canvas" />
}

