import { useEffect } from 'react'
import PokemonCard from './PokemonCard.jsx'

function App() {
  useEffect(() => {
    let animationFrame = 0
    let targetScrollY = window.scrollY

    const animateScroll = () => {
      const currentScrollY = window.scrollY
      const distance = targetScrollY - currentScrollY

      if (Math.abs(distance) < 0.5) {
        window.scrollTo(0, targetScrollY)
        animationFrame = 0
        return
      }

      window.scrollTo(0, currentScrollY + distance * 0.03)
      animationFrame = window.requestAnimationFrame(animateScroll)
    }

    const handleWheel = (event) => {
      if (event.deltaY === 0 || event.ctrlKey || event.metaKey) return

      const isPixelWheel = event.deltaMode === WheelEvent.DOM_DELTA_PIXEL
      // Small pixel deltas are typical of trackpads; leave them to native scrolling.
      if (isPixelWheel && Math.abs(event.deltaY) < 50) return

      event.preventDefault()

      if (!animationFrame) targetScrollY = window.scrollY
      const maxScrollY = document.documentElement.scrollHeight - window.innerHeight
      targetScrollY = Math.max(
        0,
        Math.min(maxScrollY, targetScrollY + Math.sign(event.deltaY) * 150),
      )

      if (!animationFrame && targetScrollY !== window.scrollY) {
        animationFrame = window.requestAnimationFrame(animateScroll)
      }
    }

    window.addEventListener('wheel', handleWheel, { passive: false })

    return () => {
      window.removeEventListener('wheel', handleWheel)
      if (animationFrame) window.cancelAnimationFrame(animationFrame)
    }
  }, [])

  return (
    <main className="app">
      <PokemonCard />
    </main>
  )
}

export default App
