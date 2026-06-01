const quickLinks = ['Sobre', 'Como Funciona', 'Benefícios', 'Para Quem', 'Por Que Guará']
const quickHrefs = ['#sobre', '#como-funciona', '#beneficios', '#para-quem', '#por-que-guara']

const contactItems = [
  {
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#4D7070" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="M2 7l10 7 10-7" />
      </svg>
    ),
    text: 'contato@guara.com.br',
  },
  {
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#4D7070" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />
      </svg>
    ),
    text: '(11) 9 9999-9999',
  },
  {
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#4D7070" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7Z" />
        <circle cx="12" cy="9" r="2.5" />
      </svg>
    ),
    text: 'São Paulo, SP',
  },
]

export default function Footer() {
  return (
    <footer style={{
      background: '#020A0A',
      borderTop: '1px solid rgba(0,212,212,0.1)',
      padding: 'clamp(48px, 6vw, 80px) clamp(20px, 5vw, 60px) 0',
    }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '48px',
          marginBottom: '48px',
        }}>
          <div>
            <div style={{ marginBottom: '14px' }}>
              <img src="/logo.png" alt="Guará" style={{ height: '36px', width: 'auto', display: 'block' }} />
            </div>
            <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '13px', color: '#4D7070', lineHeight: 1.7, maxWidth: '220px' }}>
              Controle de Acesso Automatizado. Tecnologia brasileira para ambientes mais seguros e eficientes.
            </p>
          </div>

          <div>
            <h4 style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 600, fontSize: '14px', color: '#F0FAFA', marginBottom: '16px', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
              Links Rápidos
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {quickLinks.map((l, i) => (
                <li key={l}>
                  <a href={quickHrefs[i]} className="footer-link">{l}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 600, fontSize: '14px', color: '#F0FAFA', marginBottom: '16px', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
              Contato
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {contactItems.map((c) => (
                <div key={c.text} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span style={{ display: 'flex', flexShrink: 0 }}>{c.icon}</span>
                  <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '14px', color: '#4D7070' }}>{c.text}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 600, fontSize: '14px', color: '#F0FAFA', marginBottom: '16px', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
              Redes Sociais
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {['Instagram', 'LinkedIn', 'YouTube', 'WhatsApp'].map((s) => (
                <a key={s} href="#" className="social-link">{s}</a>
              ))}
            </div>
          </div>
        </div>

        <div style={{
          borderTop: '1px solid rgba(0,212,212,0.08)',
          padding: '20px 0',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '12px',
        }}>
          <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '12px', color: '#4D7070' }}>
            © 2026 Guará · Todos os direitos reservados
          </span>
          <a href="#" className="footer-link" style={{ fontSize: '12px' }}>
            Política de Privacidade
          </a>
        </div>
      </div>
    </footer>
  )
}
