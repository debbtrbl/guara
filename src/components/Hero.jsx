import { useEffect, useRef } from 'react'

export default function Hero() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let animId

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    const particles = Array.from({ length: 60 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: Math.random() * 1.5 + 0.5,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      alpha: Math.random() * 0.5 + 0.2,
    }))

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      particles.forEach((p) => {
        p.x += p.vx
        p.y += p.vy
        if (p.x < 0) p.x = canvas.width
        if (p.x > canvas.width) p.x = 0
        if (p.y < 0) p.y = canvas.height
        if (p.y > canvas.height) p.y = 0
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(0, 212, 212, ${p.alpha})`
        ctx.fill()
      })
      animId = requestAnimationFrame(draw)
    }
    draw()

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <section
      id="hero"
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        background: 'linear-gradient(135deg, #040D0D 0%, #081515 100%)',
        padding: '100px clamp(20px, 5vw, 60px) 60px',
      }}
    >
      <canvas
        ref={canvasRef}
        style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
      />

      <div style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: 'min(600px, 80vw)',
        height: 'min(600px, 80vw)',
        background: 'radial-gradient(circle, rgba(0,212,212,0.06) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div style={{ position: 'relative', textAlign: 'center', maxWidth: '780px' }}>
        <div style={{ opacity: 0, animation: 'fadeInUp 0.7s ease 0.1s forwards' }}>
          <span className="section-label">Controle de Acesso Automatizado</span>
        </div>

        <h1
          style={{
            fontFamily: 'Outfit, sans-serif',
            fontWeight: 700,
            fontSize: 'clamp(36px, 6vw, 68px)',
            lineHeight: 1.1,
            color: '#F0FAFA',
            marginBottom: '24px',
            opacity: 0,
            animation: 'fadeInUp 0.7s ease 0.25s forwards',
          }}
        >
          Controle de Acesso{' '}
          <span style={{ color: '#00D4D4' }}>Inteligente</span>{' '}
          para o Futuro
        </h1>

        <p
          style={{
            fontFamily: 'Inter, sans-serif',
            fontWeight: 400,
            fontSize: 'clamp(16px, 2.5vw, 20px)',
            color: '#8AADAD',
            lineHeight: 1.7,
            marginBottom: '40px',
            opacity: 0,
            animation: 'fadeInUp 0.7s ease 0.4s forwards',
          }}
        >
          Automatize, monitore e proteja seus ambientes com tecnologia acessível e de fácil implementação.
        </p>

        <div
          style={{
            display: 'flex',
            gap: '16px',
            justifyContent: 'center',
            flexWrap: 'wrap',
            marginBottom: '48px',
            opacity: 0,
            animation: 'fadeInUp 0.7s ease 0.55s forwards',
          }}
        >
          <a href="#cta" className="btn-primary">Solicitar Demonstração</a>
          <a href="#como-funciona" className="btn-secondary">Conhecer a Solução</a>
        </div>

        {/* Live status pill */}
        <div
          className="hero-status"
          style={{
            justifyContent: 'center',
            alignItems: 'center',
            gap: '0',
            opacity: 0,
            animation: 'fadeInUp 0.7s ease 0.7s forwards',
          }}
        >
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '20px',
            background: 'rgba(11, 26, 26, 0.75)',
            backdropFilter: 'blur(12px)',
            border: '1px solid rgba(0, 212, 212, 0.15)',
            borderRadius: '100px',
            padding: '10px 24px',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{
                width: '7px',
                height: '7px',
                borderRadius: '50%',
                background: '#00D4D4',
                display: 'inline-block',
                boxShadow: '0 0 8px rgba(0,212,212,0.7)',
                flexShrink: 0,
              }} />
              <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '12px', color: '#8AADAD', whiteSpace: 'nowrap' }}>Sistema ativo</span>
            </div>
            <span style={{ width: '1px', height: '14px', background: 'rgba(0,212,212,0.2)', flexShrink: 0 }} />
            <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '12px', color: '#8AADAD', whiteSpace: 'nowrap' }}>+500 clientes</span>
            <span style={{ width: '1px', height: '14px', background: 'rgba(0,212,212,0.2)', flexShrink: 0 }} />
            <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '12px', color: '#8AADAD', whiteSpace: 'nowrap' }}>99,9% uptime</span>
          </div>
        </div>
      </div>

      <div
        style={{
          position: 'absolute',
          bottom: '32px',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '6px',
          opacity: 0.5,
        }}
        className="animate-bounce-slow"
      >
        <span style={{ fontFamily: 'Inter', fontSize: '11px', color: '#4D7070', letterSpacing: '0.08em' }}>scroll</span>
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="#00D4D4" strokeWidth="1.5">
          <path d="M5 8l5 5 5-5" />
        </svg>
      </div>
    </section>
  )
}
