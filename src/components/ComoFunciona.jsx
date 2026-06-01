import { useScrollReveal } from '../hooks/useScrollReveal'

const steps = [
  {
    num: '01',
    icon: (
      <svg width="28" height="28" viewBox="0 0 32 32" fill="none" stroke="#00D4D4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="4" width="24" height="24" rx="4" />
        <path d="M10 16h12M16 10v12" />
      </svg>
    ),
    title: 'Instalação Simplificada',
    desc: 'Hardware instalado em poucas horas, sem obras complexas ou interrupções na sua rotina.',
  },
  {
    num: '02',
    icon: (
      <svg width="28" height="28" viewBox="0 0 32 32" fill="none" stroke="#00D4D4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="8" y="2" width="16" height="28" rx="4" />
        <circle cx="16" cy="22" r="2" fill="#00D4D4" stroke="none" />
        <line x1="12" y1="8" x2="20" y2="8" />
        <line x1="12" y1="13" x2="18" y2="13" />
      </svg>
    ),
    title: 'Cadastro e Configuração',
    desc: 'Usuários e permissões configurados pela plataforma web ou app mobile de forma intuitiva.',
  },
  {
    num: '03',
    icon: (
      <svg width="28" height="28" viewBox="0 0 32 32" fill="none" stroke="#00D4D4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="16" cy="16" r="12" />
        <path d="M11 16l4 4 6-7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: 'Acesso Automatizado',
    desc: 'Controle em tempo real com logs completos, alertas instantâneos e relatórios automáticos.',
  },
]

export default function ComoFunciona() {
  const { ref, visible } = useScrollReveal()

  return (
    <section
      id="como-funciona"
      ref={ref}
      className="dot-grid"
      style={{
        padding: 'clamp(60px, 8vw, 120px) clamp(20px, 5vw, 60px)',
        background: '#0B1A1A',
      }}
    >
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '64px', opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(24px)', transition: 'opacity 0.6s ease, transform 0.6s ease' }}>
          <span className="section-label">Como Funciona</span>
          <h2 style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 700, fontSize: 'clamp(26px, 4vw, 40px)', color: '#F0FAFA' }}>
            Três passos para um ambiente mais seguro
          </h2>
        </div>

        {/* Steps grid with desktop connector */}
        <div style={{ position: 'relative' }}>
          {/* Horizontal connector — shown via CSS on desktop only */}
          <div className="step-line" />

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '32px' }}>
            {steps.map((step, i) => (
              <div
                key={step.num}
                style={{
                  opacity: visible ? 1 : 0,
                  transform: visible ? 'translateY(0)' : 'translateY(32px)',
                  transition: `opacity 0.6s ease ${i * 0.15}s, transform 0.6s ease ${i * 0.15}s`,
                  position: 'relative',
                  zIndex: 1,
                }}
              >
                <div className="benefit-card" style={{ textAlign: 'center', paddingTop: '32px' }}>
                  {/* Step number badge */}
                  <div style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '50%',
                    background: 'rgba(0,212,212,0.1)',
                    border: '1px solid rgba(0,212,212,0.3)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 20px',
                    fontFamily: 'Outfit, sans-serif',
                    fontWeight: 700,
                    fontSize: '13px',
                    color: '#00D4D4',
                    letterSpacing: '0.04em',
                  }}>
                    {step.num}
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '20px' }}>
                    <div style={{
                      width: '64px',
                      height: '64px',
                      borderRadius: '16px',
                      background: 'rgba(0,212,212,0.08)',
                      border: '1px solid rgba(0,212,212,0.2)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}>
                      {step.icon}
                    </div>
                  </div>
                  <h3 style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 600, fontSize: '20px', color: '#F0FAFA', marginBottom: '12px' }}>{step.title}</h3>
                  <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '15px', color: '#8AADAD', lineHeight: 1.7 }}>{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
