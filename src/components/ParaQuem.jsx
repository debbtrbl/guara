import { useScrollReveal } from '../hooks/useScrollReveal'

const segments = [
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#00D4D4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 10l10-6 10 6-10 6-10-6Z" />
        <path d="M6 12.5v4.5c0 1.1 2.7 2 6 2s6-.9 6-2v-4.5" />
        <line x1="22" y1="10" x2="22" y2="16" />
      </svg>
    ),
    title: 'Instituições de Ensino',
    desc: 'Escolas, universidades e cursos que precisam de controle de entrada seguro para alunos e funcionários.',
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#00D4D4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path d="M3 9h18" />
        <path d="M9 21V9" />
        <rect x="12" y="13" width="3" height="3" />
        <rect x="5" y="13" width="3" height="3" />
        <rect x="5" y="5" width="3" height="2" />
        <rect x="12" y="5" width="3" height="2" />
      </svg>
    ),
    title: 'Empresas',
    desc: 'Escritórios e indústrias que buscam automatizar o acesso a áreas restritas com eficiência.',
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#00D4D4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 10l3-4 3 4v10H3V10Z" />
        <path d="M15 6l3-4 3 4v14h-6V6Z" />
        <path d="M9 20v-5h2v5" />
        <line x1="9" y1="10" x2="15" y2="10" />
      </svg>
    ),
    title: 'Condomínios',
    desc: 'Residenciais e comerciais com necessidade de portaria inteligente e registro de visitantes.',
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#00D4D4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <line x1="12" y1="8" x2="12" y2="16" />
        <line x1="8" y1="12" x2="16" y2="12" />
      </svg>
    ),
    title: 'Clínicas e Hospitais',
    desc: 'Ambientes que exigem controle rigoroso de acesso a áreas sensíveis e setores restritos.',
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#00D4D4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="17" rx="2" />
        <line x1="3" y1="10" x2="21" y2="10" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <rect x="8" y="14" width="3" height="3" fill="#00D4D4" stroke="none" />
      </svg>
    ),
    title: 'Eventos',
    desc: 'Controle de credenciamento e acesso em eventos corporativos e culturais de qualquer porte.',
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#00D4D4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="5" y="11" width="14" height="11" rx="2" />
        <path d="M8 11V7a4 4 0 0 1 8 0v4" />
        <circle cx="12" cy="17" r="1.5" fill="#00D4D4" stroke="none" />
      </svg>
    ),
    title: 'Outros Ambientes',
    desc: 'Qualquer ambiente que necessite de acesso controlado, monitorado e auditável.',
  },
]

export default function ParaQuem() {
  const { ref, visible } = useScrollReveal()

  return (
    <section
      id="para-quem"
      ref={ref}
      className="dot-grid"
      style={{
        padding: 'clamp(60px, 8vw, 120px) clamp(20px, 5vw, 60px)',
        background: '#0B1A1A',
      }}
    >
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '64px', opacity: visible ? 1 : 0, transform: visible ? 'none' : 'translateY(24px)', transition: 'opacity 0.6s ease, transform 0.6s ease' }}>
          <span className="section-label">Para Quem</span>
          <h2 style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 700, fontSize: 'clamp(26px, 4vw, 40px)', color: '#F0FAFA' }}>
            Soluções para diferentes segmentos
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
          {segments.map((s, i) => (
            <div
              key={s.title}
              className="benefit-card"
              style={{
                display: 'flex',
                gap: '16px',
                alignItems: 'flex-start',
                opacity: visible ? 1 : 0,
                transform: visible ? 'translateY(0)' : 'translateY(28px)',
                transition: `opacity 0.6s ease ${i * 0.1}s, transform 0.6s ease ${i * 0.1}s`,
              }}
            >
              <div style={{
                width: '44px',
                height: '44px',
                borderRadius: '10px',
                background: 'rgba(0,212,212,0.07)',
                border: '1px solid rgba(0,212,212,0.15)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}>
                {s.icon}
              </div>
              <div>
                <h3 style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 600, fontSize: '17px', color: '#F0FAFA', marginBottom: '6px' }}>{s.title}</h3>
                <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '14px', color: '#8AADAD', lineHeight: 1.6 }}>{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
