'use client'

import { useEffect, useState } from 'react'

export default function Page() {
  const [phase, setPhase] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setPhase(prev => (prev + 1) % 4)
    }, 2000)
    return () => clearInterval(interval)
  }, [])

  return (
    <main style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: '#0a0a0a',
      overflow: 'hidden'
    }}>
      <div style={{
        display: 'flex',
        gap: '20px',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            style={{
              width: '20px',
              height: '20px',
              borderRadius: '50%',
              background: phase === i ? '#f45319' : '#333',
              boxShadow: phase === i ? '0 0 30px #f45319, 0 0 60px rgba(244,83,25,0.5)' : 'none',
              transition: 'all 0.5s ease',
              transform: phase === i ? 'scale(1.5)' : 'scale(1)',
              animation: phase === i ? 'pulse 1s ease-in-out infinite' : 'none'
            }}
          />
        ))}
      </div>
      <div style={{
        marginTop: '40px',
        color: '#fff',
        fontSize: '24px',
        fontWeight: '300',
        letterSpacing: '2px',
        textTransform: 'uppercase',
        opacity: 0.7
      }}>
        Evolving
      </div>
      <style jsx>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
      `}</style>
    </main>
  )
}
