import { useState, type MouseEvent } from 'react'
import './App.css'

function App() {
  const [noButtonPosition, setNoButtonPosition] = useState({ x: 0, y: 0 })
  const [showResponse, setShowResponse] = useState(false)

  const moveNoButton = () => {
    // Calculate random position within viewport bounds with padding to keep button visible
    const isMobile = window.innerWidth < 768
    const padding = isMobile ? 10 : 20 // Less padding on mobile for more movement space
    const buttonWidth = isMobile ? 180 : 250 // Smaller estimate for mobile
    const buttonHeight = isMobile ? 70 : 100
    
    // Calculate safe boundaries
    const minX = padding
    const minY = padding
    const maxX = Math.max(minX, window.innerWidth - buttonWidth - padding)
    const maxY = Math.max(minY, window.innerHeight - buttonHeight - padding)
    
    // Generate random position within safe boundaries
    const randomX = minX + Math.random() * (maxX - minX)
    const randomY = minY + Math.random() * (maxY - minY)
    
    // Ensure values are within bounds
    const safeX = Math.min(Math.max(randomX, minX), maxX)
    const safeY = Math.min(Math.max(randomY, minY), maxY)
    
    setNoButtonPosition({ x: safeX, y: safeY })
  }

  const handleNoHover = () => {
    moveNoButton()
  }

  const handleNoClick = (e: MouseEvent<HTMLButtonElement>) => {
    e.preventDefault()
    moveNoButton()
  }

  const handleNoMouseDown = (e: MouseEvent<HTMLButtonElement>) => {
    e.preventDefault()
    moveNoButton()
  }

  const handleYesClick = () => {
    setShowResponse(true)
  }

  if (showResponse) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pastel-pink via-white to-old-rose/30 flex items-center justify-center p-4 relative overflow-hidden">
        {/* Falling hearts background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="heart-fall text-5xl absolute top-0 left-10">💖</div>
          <div className="heart-fall text-4xl absolute top-0 left-1/4 animation-delay-2">💗</div>
          <div className="heart-fall text-6xl absolute top-0 left-1/2 animation-delay-4">💕</div>
          <div className="heart-fall text-5xl absolute top-0 right-1/4 animation-delay-6">💝</div>
          <div className="heart-fall text-4xl absolute top-0 right-10 animation-delay-8">❤️</div>
        </div>

        <div className="text-center animate-fade-in relative z-10">
          {/* Bouncing heart */}
          <div className="text-9xl mb-8 animate-bounce-slow">❤️</div>
          
          {/* Main message */}
          <h1 className="text-7xl md:text-9xl text-hot-rose mb-8 animate-slide-up leading-tight">
            Yay! 💕
          </h1>
          
          {/* Success message */}
          <p className="text-3xl md:text-4xl text-cherry-rose font-bold animate-slide-up delay-100 mb-6">
            I knew you'd say yes! 😊
          </p>
          
          {/* Valentine's Day message */}
          <p className="text-2xl md:text-3xl text-old-rose animate-slide-up delay-200 mb-8">
            Happy Valentine's Day! 🌹
          </p>

          {/* Additional romantic message */}
          <div className="mt-12 animate-slide-up delay-200">
            <p className="text-xl md:text-2xl text-blush-rose font-medium italic mb-4">
              You've made this day special! ✨
            </p>
            <div className="flex justify-center gap-4 text-4xl">
              💑 💐 🎉
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pastel-pink via-white to-old-rose/30 flex items-center justify-center p-4 overflow-hidden">
      {/* Floating hearts background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="heart-float text-6xl absolute top-10 left-10">💕</div>
        <div className="heart-float text-4xl absolute top-20 right-20 animation-delay-2">💖</div>
        <div className="heart-float text-5xl absolute bottom-20 left-1/4 animation-delay-4">💝</div>
        <div className="heart-float text-3xl absolute top-1/3 right-1/3 animation-delay-6">💗</div>
        <div className="heart-float text-4xl absolute bottom-1/4 right-1/4 animation-delay-8">💓</div>
      </div>

      {/* Main proposal card */}
      <div className="relative z-10 bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl p-8 md:p-12 max-w-2xl w-full border-4 border-blush-rose/30">
        <div className="text-center">
          {/* Heart decoration */}
          <div className="text-7xl mb-6 animate-pulse-slow">❤️</div>
          
          {/* Main question */}
          <h1 className="text-4xl md:text-6xl text-cherry-rose mb-4 leading-tight">
            Will you be my Valentine?
          </h1>
          
          <p className="text-xl md:text-2xl text-old-rose mb-12 font-medium">
            Choose wisely... 😉
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center relative min-h-[200px]">
            {/* Yes button - always stays in place */}
            <button
              onClick={handleYesClick}
              className="yes-button relative px-12 py-4 text-2xl font-bold text-white bg-gradient-to-r from-hot-rose to-blush-rose rounded-full shadow-lg hover:shadow-2xl hover:scale-110 transition-all duration-300 z-20"
            >
              Yes! 💖
            </button>

            {/* No button - moves on hover, click, or mousedown */}
            <button
              onMouseEnter={handleNoHover}
              onClick={handleNoClick}
              onMouseDown={handleNoMouseDown}
              onTouchStart={moveNoButton}
              style={{
                position: noButtonPosition.x === 0 && noButtonPosition.y === 0 ? 'relative' : 'fixed',
                left: noButtonPosition.x === 0 ? 'auto' : `${noButtonPosition.x}px`,
                top: noButtonPosition.y === 0 ? 'auto' : `${noButtonPosition.y}px`,
              }}
              className="no-button px-12 py-4 text-2xl font-bold text-cherry-rose bg-white border-4 border-cherry-rose rounded-full shadow-lg hover:shadow-2xl transition-all duration-200 z-10"
            >
              No 😢
            </button>
          </div>

          <p className="text-sm text-old-rose/70 mt-8 italic">
            Hint: The "No" button is a bit shy... 🙈
          </p>
        </div>
      </div>
    </div>
  )
}

export default App
