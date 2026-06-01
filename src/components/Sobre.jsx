import { useScrollReveal } from '../hooks/useScrollReveal'

const stats = [
  { value: '+500', label: 'Clientes ativos' },
  { value: '99,9%', label: 'Uptime garantido' },
  { value: '24/7', label: 'Suporte dedicado' },
]

const cards = [
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#00D4D4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2l8 3v5c0 5.5-3.5 10-8 11.5C7.5 20 4 15.5 4 10V5L12 2Z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
    title: 'Missão',
    text: 'Democratizar o acesso a tecnologias de segurança de alta qualidade.',
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#00D4D4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <circle cx="12" cy="12" r="5" />
        <circle cx="12" cy="12" r="1.5" fill="#00D4D4" stroke="none" />
      </svg>
    ),
    title: 'Propósito',
    text: 'Tornar ambientes mais seguros e eficientes com soluções inteligentes.',
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#00D4D4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7Z" />
        <circle cx="12" cy="9" r="2.5" />
      </svg>
    ),
    title: 'Origem',
    text: 'Empresa 100% brasileira, com suporte local e conhecimento do mercado nacional.',
  },
]

export default function Sobre() {
  const { ref, visible } = useScrollReveal()

  return (
    <section
      id="sobre"
      ref={ref}
      style={{
        padding: 'clamp(60px, 8vw, 120px) clamp(20px, 5vw, 60px)',
        background: '#040D0D',
      }}
    >
      <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '64px', alignItems: 'center' }}>
        <div style={{ opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(32px)', transition: 'opacity 0.7s ease, transform 0.7s ease' }}>
          <span className="section-label">Sobre a Guará</span>
          <h2 style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 700, fontSize: 'clamp(28px, 4vw, 42px)', color: '#F0FAFA', lineHeight: 1.2, marginBottom: '20px' }}>
            Nascemos para redefinir o controle de acesso
          </h2>
          <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '16px', color: '#8AADAD', lineHeight: 1.8, marginBottom: '40px' }}>
            A Guará é uma empresa brasileira especializada em soluções de controle de acesso automatizado.
            Desenvolvemos tecnologia que combina segurança, praticidade e inteligência para proteger os
            ambientes que mais importam para você.
          </p>

          <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap' }}>
            {stats.map((s) => (
              <div key={s.label}>
                <div style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 700, fontSize: '32px', color: '#00D4D4', lineHeight: 1 }}>{s.value}</div>
                <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '13px', color: '#8AADAD', marginTop: '4px' }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0)' : 'translateY(32px)',
            transition: 'opacity 0.7s ease 0.2s, transform 0.7s ease 0.2s',
          }}
        >
          <div style={{
            background: '#0B1A1A',
            border: '1px solid rgba(0,212,212,0.2)',
            borderRadius: '16px',
            padding: '48px 36px',
            display: 'flex',
            flexDirection: 'column',
            gap: '24px',
            position: 'relative',
            overflow: 'hidden',
          }}>
            <div style={{
              position: 'absolute',
              top: '-40px',
              right: '-40px',
              width: '180px',
              height: '180px',
              background: 'radial-gradient(circle, rgba(0,212,212,0.1) 0%, transparent 70%)',
              borderRadius: '50%',
              pointerEvents: 'none',
            }} />
            {cards.map((item) => (
              <div key={item.title} style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                <div style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '10px',
                  background: 'rgba(0,212,212,0.08)',
                  border: '1px solid rgba(0,212,212,0.15)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}>
                  {item.icon}
                </div>
                <div>
                  <div style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 600, fontSize: '16px', color: '#F0FAFA', marginBottom: '4px' }}>{item.title}</div>
                  <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '14px', color: '#8AADAD', lineHeight: 1.6 }}>{item.text}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
