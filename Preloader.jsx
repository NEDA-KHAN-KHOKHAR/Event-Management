import { useEffect, useState } from 'react'

export default function Preloader() {
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setHidden(true), 2000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div id="preloader" className={hidden ? 'hide' : ''}>
      <div className="pre-title">CONVENTIONX</div>
      <div className="pre-sub">Loading the Future of Conventions</div>
      <div className="pre-bar">
        <div className="pre-fill" />
      </div>
    </div>
  )
}
