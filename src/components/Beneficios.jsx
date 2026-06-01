import { useScrollReveal } from '../hooks/useScrollReveal'

const benefits = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="#00D4D4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 3L24 8V14C24 19.5 19.5 24.5 14 26C8.5 24.5 4 19.5 4 14V8L14 3Z" />
        <path d="M10 14l3 3 5-6" />
      </svg>
    ),
    title: 'Segurança',
    desc: 'Controle preciso de quem entra e sai, com registros auditáveis e rastreabilidade completa.',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="#00D4D4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 4v8l5 3" />
        <circle cx="14" cy="14" r="10" />
        <path d="M4 14h3M21 14h3M14 4V7M14 21v3" strokeOpacity="0.4" />
      </svg>
    ),
    title: 'Automação',
    desc: 'Elimine processos manuais e reduza erros humanos com fluxos de acesso totalmente automatizados.',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="#00D4D4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 20l5-5 4 4 6-8 5 3" />
        <rect x="3" y="3" width="22" height="22" rx="3" strokeOpacity="0.3" />
      </svg>
    ),
    title: 'Baixo Custo',
    desc: 'Solução acessível com ROI comprovado para diferentes portes de empresa, sem abrir mão da qualidade.',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="#00D4D4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="22" height="22" rx="3" />
        <path d="M8 14h5v5H8zM15 8h5v5h-5zM8 8h5v5H8zM15 14h5v5h-5z" strokeOpacity="0.4" />
        <rect x="9" y="9" width="3" height="3" fill="#00D4D4" stroke="none" />
        <rect x="16" y="15" width="3" height="3" fill="#00D4D4" stroke="none" />
      </svg>
    ),
    title: 'Controle Total',
    desc: 'Dashboard centralizado com visibilidade em tempo real de todos os pontos de acesso.',
  },
]

export default function Beneficios() {
  const { ref, visible } = useScrollReveal()

  return (
    <section
      id="beneficios"
      ref={ref}
      style={{
        padding: 'clamp(60px, 8vw, 120px) clamp(20px, 5vw, 60px)',
        background: '#040D0D',
      }}
    >
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '64px', opacity: visible ? 1 : 0, transform: visible ? 'none' : 'translateY(24px)', transition: 'all 0.6s ease' }}>
          <span className="section-label">Benefícios</span>
          <h2 style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 700, fontSize: 'clamp(26px, 4vw, 40px)', color: '#F0FAFA' }}>
            O que o Guará oferece para você
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '24px' }}>
          {benefits.map((b, i) => (
            <div
              key={b.title}
              className="benefit-card"
              style={{
                opacity: visible ? 1 : 0,
                transform: visible ? 'translateY(0)' : 'translateY(32px)',
                transition: `all 0.6s ease ${i * 0.12}s`,
              }}
            >
              <div style={{
                width: '52px',
                height: '52px',
                borderRadius: '12px',
                background: 'rgba(0,212,212,0.08)',
                border: '1px solid rgba(0,212,212,0.15)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '20px',
              }}>
                {b.icon}
              </div>
              <h3 style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 600, fontSize: '19px', color: '#F0FAFA', marginBottom: '10px' }}>{b.title}</h3>
              <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '15px', color: '#8AADAD', lineHeight: 1.7 }}>{b.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
