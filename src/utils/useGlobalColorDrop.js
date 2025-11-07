import { useEffect } from 'react'

export default function useGlobalColorDrop() {
  useEffect(() => {
    const onDragOver = (e) => {
      const color = e.dataTransfer?.getData('text/drag-color')
      if (color) {
        const target = e.target.closest?.('[data-color-target]')
        if (target) {
          e.preventDefault()
          target.classList.add('color-target-hover')
        }
      }
    }

    const onDrop = (e) => {
      const color = e.dataTransfer?.getData('text/drag-color')
      const target = e.target.closest?.('[data-color-target]')
      if (color && target) {
        e.preventDefault()
        target.style.setProperty('--section-accent', color)
        target.classList.remove('color-target-hover')
        target.classList.add('color-target-animate')
        setTimeout(() => target.classList.remove('color-target-animate'), 700)
      }
    }

    const onDragLeave = (e) => {
      const target = e.target.closest?.('[data-color-target]')
      if (target) target.classList.remove('color-target-hover')
    }

    document.addEventListener('dragover', onDragOver)
    document.addEventListener('drop', onDrop)
    document.addEventListener('dragleave', onDragLeave)
    return () => {
      document.removeEventListener('dragover', onDragOver)
      document.removeEventListener('drop', onDrop)
      document.removeEventListener('dragleave', onDragLeave)
    }
  }, [])
}






