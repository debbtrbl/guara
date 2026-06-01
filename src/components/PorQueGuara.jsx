import { useScrollReveal } from '../hooks/useScrollReveal'

const diferenciais = [
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="#00D4D4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M11 2L3 6v6c0 5 3.5 9 8 10 4.5-1 8-5 8-10V6L11 2Z" />
      </svg>
    ),
    title: 'Tecnologia Acessível',
    desc: 'Preço justo sem abrir mão de recursos avançados. Democratizamos o controle de acesso para empresas de todos os portes.',
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="#00D4D4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="11" cy="11" r="9" />
        <path d="M7 11l3 3 5-5" />
      </svg>
    ),
    title: 'Implementação Simplificada',
    desc: 'Instalação rápida e suporte dedicado em todo o processo, do planejamento à operação.',
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="#00D4D4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="8" height="8" rx="2" />
        <rect x="12" y="2" width="8" height="8" rx="2" />
        <rect x="2" y="12" width="8" height="8" rx="2" />
        <rect x="12" y="12" width="8" height="8" rx="2" />
      </svg>
    ),
    title: 'Solução Adaptável',
    desc: 'Escalável para ambientes pequenos ou grandes redes de unidades, com a mesma qualidade em qualquer escala.',
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="#00D4D4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="4" width="18" height="14" rx="3" />
        <path d="M2 8h18" />
        <circle cx="6" cy="13" r="1.5" fill="#00D4D4" stroke="none" />
      </svg>
    ),
    title: 'Interface Intuitiva',
    desc: 'Painel web e app mobile fáceis de usar, sem necessidade de treinamento extenso ou conhecimento técnico avançado.',
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="#00D4D4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 18l4-8 4 5 3-4 4 7H3Z" />
        <circle cx="18" cy="5" r="3" />
        <path d="M18 2v1.5M18 7v1.5M21 5h-1.5M15 5h-1.5" strokeWidth="1" />
      </svg>
    ),
    title: 'Monitoramento Inteligente',
    desc: 'Alertas em tempo real, relatórios automáticos e histórico completo de acessos para decisões embasadas em dados.',
  },
]

export default function PorQueGuara() {
  const { ref, visible } = useScrollReveal()

  return (
    <section
      id="por-que-guara"
      ref={ref}
      style={{
        padding: 'clamp(60px, 8vw, 120px) clamp(20px, 5vw, 60px)',
        background: '#040D0D',
      }}
    >
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '64px', opacity: visible ? 1 : 0, transform: visible ? 'none' : 'translateY(24px)', transition: 'opacity 0.6s ease, transform 0.6s ease' }}>
          <span className="section-label">Por Que Escolher</span>
          <h2 style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 700, fontSize: 'clamp(26px, 4vw, 40px)', color: '#F0FAFA' }}>
            Por que escolher o Guará?
          </h2>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', maxWidth: '820px', margin: '0 auto' }}>
          {diferenciais.map((d, i) => (
            <div
              key={d.title}
              className="card-hover"
              style={{
                display: 'flex',
                gap: '20px',
                alignItems: 'flex-start',
                padding: '28px 24px',
                background: '#0B1A1A',
                border: '1px solid rgba(0,212,212,0.15)',
                borderRadius: '12px',
                opacity: visible ? 1 : 0,
                transform: visible ? 'translateX(0)' : 'translateX(-24px)',
                transition: `opacity 0.6s ease ${i * 0.1}s, transform 0.6s ease ${i * 0.1}s, border-color 0.25s ease, box-shadow 0.25s ease`,
              }}
            >
              <div style={{
                width: '44px',
                height: '44px',
                borderRadius: '10px',
                background: 'rgba(0,212,212,0.08)',
                border: '1px solid rgba(0,212,212,0.2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}>
                {d.icon}
              </div>
              <div>
                <h3 style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 600, fontSize: '18px', color: '#F0FAFA', marginBottom: '6px' }}>{d.title}</h3>
                <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '15px', color: '#8AADAD', lineHeight: 1.7 }}>{d.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
