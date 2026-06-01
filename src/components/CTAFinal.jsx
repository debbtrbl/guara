import { useScrollReveal } from '../hooks/useScrollReveal'

export default function CTAFinal() {
  const { ref, visible } = useScrollReveal()

  return (
    <section
      id="cta"
      ref={ref}
      style={{
        padding: 'clamp(80px, 10vw, 140px) clamp(20px, 5vw, 60px)',
        background: '#040D0D',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Outer glow */}
      <div style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '700px',
        height: '500px',
        background: 'radial-gradient(ellipse, rgba(0,212,212,0.07) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div
        style={{
          position: 'relative',
          maxWidth: '720px',
          margin: '0 auto',
          opacity: visible ? 1 : 0,
          transform: visible ? 'translateY(0)' : 'translateY(32px)',
          transition: 'opacity 0.7s ease, transform 0.7s ease',
        }}
      >
        {/* Gradient border card */}
        <div style={{
          background: 'linear-gradient(135deg, rgba(0,212,212,0.18) 0%, rgba(0,212,212,0.04) 100%)',
          borderRadius: '24px',
          padding: '2px',
        }}>
          <div style={{
            background: 'linear-gradient(160deg, #081414 0%, #040D0D 100%)',
            borderRadius: '22px',
            padding: 'clamp(40px, 6vw, 64px) clamp(24px, 5vw, 72px)',
            textAlign: 'center',
            position: 'relative',
            overflow: 'hidden',
          }}>
            {/* Inner corner glows */}
            <div style={{
              position: 'absolute',
              top: '-60px',
              left: '-60px',
              width: '200px',
              height: '200px',
              background: 'radial-gradient(circle, rgba(0,212,212,0.08) 0%, transparent 70%)',
              pointerEvents: 'none',
            }} />
            <div style={{
              position: 'absolute',
              bottom: '-60px',
              right: '-60px',
              width: '200px',
              height: '200px',
              background: 'radial-gradient(circle, rgba(0,212,212,0.06) 0%, transparent 70%)',
              pointerEvents: 'none',
            }} />

            <div style={{ position: 'relative' }}>
              <div style={{
                display: 'inline-block',
                background: 'rgba(0,212,212,0.1)',
                border: '1px solid rgba(0,212,212,0.25)',
                borderRadius: '100px',
                padding: '6px 18px',
                marginBottom: '28px',
              }}>
                <span style={{ fontFamily: 'Inter, sans-serif', fontWeight: 600, fontSize: '12px', color: '#00D4D4', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                  Demo Gratuita
                </span>
              </div>

              <h2 style={{
                fontFamily: 'Outfit, sans-serif',
                fontWeight: 700,
                fontSize: 'clamp(28px, 5vw, 48px)',
                color: '#F0FAFA',
                lineHeight: 1.2,
                marginBottom: '16px',
              }}>
                Pronto para transformar a{' '}
                <span style={{ color: '#00D4D4' }}>segurança</span>{' '}
                do seu ambiente?
              </h2>

              <p style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: 'clamp(15px, 2vw, 18px)',
                color: '#8AADAD',
                lineHeight: 1.7,
                marginBottom: '40px',
              }}>
                Solicite uma demonstração gratuita e veja o Guará em ação.
                Sem compromisso, sem taxa de instalação.
              </p>

              <a
                href="mailto:contato@guara.com.br?subject=Solicitar Demonstração"
                className="btn-primary"
                style={{ fontSize: '17px', padding: '16px 36px' }}
              >
                Solicitar Demonstração
              </a>

              <p style={{ marginTop: '20px', fontFamily: 'Inter, sans-serif', fontSize: '13px', color: '#4D7070' }}>
                Respondemos em até 24 horas · Sem custo
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
