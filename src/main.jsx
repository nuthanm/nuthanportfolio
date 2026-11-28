import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

// Feed the pointer position to whichever .spotlight card is under the cursor.
if (typeof window !== 'undefined' && window.matchMedia('(hover: hover)').matches) {
  window.addEventListener(
    'pointermove',
    (event) => {
      const card = event.target instanceof Element ? event.target.closest('.spotlight') : null
      if (!card) return
      const rect = card.getBoundingClientRect()
      card.style.setProperty('--mx', `${event.clientX - rect.left}px`)
      card.style.setProperty('--my', `${event.clientY - rect.top}px`)
    },
    { passive: true }
  )
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
