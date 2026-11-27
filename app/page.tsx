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
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      background: '#0a0a0a',
      overflow: 'hidden',
      position: 'relative'
    }}>
      {/* Abstract moving pattern background */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: `
          radial-gradient(circle at 20% 30%, rgba(244,83,25,0.15) 0%, transparent 50%),
          radial-gradient(circle at 80% 70%, rgba(244,83,25,0.1) 0%, transparent 50%),
          radial-gradient(circle at 50% 50%, rgba(155,216,232,0.08) 0%, transparent 60%)
        `,
        animation: 'backgroundMove 15s ease-in-out infinite alternate'
      }} />
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: `
          linear-gradient(45deg, transparent 0%, rgba(244,83,25,0.03) 50%, transparent 100%),
          linear-gradient(-45deg, transparent 0%, rgba(155,216,232,0.03) 50%, transparent 100%)
        `,
        animation: 'gradientRotate 20s linear infinite'
      }} />
      <div style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '600px',
        height: '600px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(244,83,25,0.05) 0%, transparent 70%)',
        animation: 'expandPulse 8s ease-in-out infinite'
      }} />

      {/* Animation dots */}
      <div style={{
        display: 'flex',
        gap: '20px',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        zIndex: 1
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

      {/* Evolving text */}
      <div style={{
        marginTop: '40px',
        color: '#fff',
        fontSize: '24px',
        fontWeight: '300',
        letterSpacing: '2px',
        textTransform: 'uppercase',
        opacity: 0.7,
        position: 'relative',
        zIndex: 1
      }}>
        Evolving
      </div>

      <style jsx>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
        @keyframes backgroundMove {
          0% { transform: scale(1) rotate(0deg); }
          100% { transform: scale(1.1) rotate(10deg); }
        }
        @keyframes gradientRotate {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        @keyframes expandPulse {
          0%, 100% { transform: translate(-50%, -50%) scale(1); opacity: 0.5; }
          50% { transform: translate(-50%, -50%) scale(1.2); opacity: 0.8; }
        }
      `}</style>
    </main>
  )
}
