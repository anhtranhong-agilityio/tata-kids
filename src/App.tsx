import { useEffect, useState } from 'react'
import './App.css'

// Placeholder shell until the Home and Meet screens land (see the "[W1] Home screen" card).
function App() {
  const [online, setOnline] = useState(navigator.onLine)

  useEffect(() => {
    const update = () => setOnline(navigator.onLine)
    window.addEventListener('online', update)
    window.addEventListener('offline', update)
    return () => {
      window.removeEventListener('online', update)
      window.removeEventListener('offline', update)
    }
  }, [])

  return (
    <main className="shell">
      <img className="shell__logo" src="/logo.svg" alt="" width={192} height={192} />
      <h1 className="shell__title">Mila&apos;s Words</h1>
      <p className="shell__status" aria-live="polite">
        {online ? 'Online' : 'Offline – still works!'}
      </p>
    </main>
  )
}

export default App
