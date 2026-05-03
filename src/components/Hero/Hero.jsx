import { motion } from 'framer-motion'
import './Hero.css'

const headline = ['Tu primera', 'presencia web,', 'hecha a tu medida.']

const wordVariants = {
  hidden: { y: '110%', opacity: 0 },
  visible: (i) => ({
    y: '0%',
    opacity: 1,
    transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.5 + i * 0.12 },
  }),
}

const fadeUp = (delay = 0) => ({
  initial: { y: 30, opacity: 0 },
  animate: { y: 0, opacity: 1 },
  transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1], delay },
})

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero__orb hero__orb--1" />
      <div className="hero__orb hero__orb--2" />
      <div className="hero__orb hero__orb--3" />

      <div className="hero__content">
        <motion.div className="hero__badge" {...fadeUp(0.3)}>
          <span className="hero__badge-dot" />
          Diseño web profesional · El Salvador
        </motion.div>

        <h1 className="hero__headline">
          {headline.map((line, i) => (
            <span key={i} className="hero__line-wrap">
              <motion.span
                className="hero__line"
                variants={wordVariants}
                initial="hidden"
                animate="visible"
                custom={i}
              >
                {i === 2 ? (
                  <>
                    hecha a tu{' '}
                    <span className="hero__accent">medida.</span>
                  </>
                ) : (
                  line
                )}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p className="hero__sub" {...fadeUp(1.0)}>
          Construimos landing pages que convencen desde el primer scroll.
          <br />
          Diseño a tu medida. Animaciones modernas. Listo en días.
        </motion.p>

        <motion.div className="hero__ctas" {...fadeUp(1.2)}>
          <a href="#pricing" className="hero__btn hero__btn--primary">
            Ver paquetes
          </a>
          <a href="#work" className="hero__btn hero__btn--ghost">
            Ver demos →
          </a>
        </motion.div>

        <motion.div className="hero__tags" {...fadeUp(1.4)}>
          {['Diseño único', 'Animaciones modernas', 'SEO básico', 'Entrega en días'].map((t) => (
            <span key={t} className="hero__tag">
              {t}
            </span>
          ))}
        </motion.div>
      </div>

      <motion.div
        className="hero__mockup-outer"
        initial={{ y: 80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1], delay: 1.3 }}
      >
        <div className="hero__mockup-glow" />
        <motion.div
          className="hero__browser"
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 5, ease: 'easeInOut', repeat: Infinity }}
        >
          <div className="hero__browser-chrome">
            <div className="hero__browser-dots">
              <span className="dot dot--red" />
              <span className="dot dot--yellow" />
              <span className="dot dot--green" />
            </div>
            <div className="hero__browser-url">clinicaserrano.com</div>
          </div>
          <div className="hero__browser-body">
            <div className="hero__demo-nav">
              <span className="hero__demo-logo">Clínica Serrano</span>
              <div className="hero__demo-navlinks">
                <span>Servicios</span>
                <span>Médicos</span>
                <span>Contacto</span>
              </div>
            </div>
            <div className="hero__demo-hero-section">
              <div className="hero__demo-glow" />
              <div className="hero__demo-eyebrow">Tu salud, en manos expertas</div>
              <div className="hero__demo-h1">
                Atención médica<br />
                <span className="hero__demo-accent">especializada</span>
              </div>
              <div className="hero__demo-btn-row">
                <div className="hero__demo-pill">Agendar cita →</div>
                <div className="hero__demo-pill hero__demo-pill--ghost">Ver servicios</div>
              </div>
            </div>
            <div className="hero__demo-stats">
              <div className="hero__demo-stat">
                <span className="hero__demo-num">15+</span>
                <span className="hero__demo-label">Especialistas</span>
              </div>
              <div className="hero__demo-stat">
                <span className="hero__demo-num">8k+</span>
                <span className="hero__demo-label">Pacientes</span>
              </div>
              <div className="hero__demo-stat">
                <span className="hero__demo-num">20</span>
                <span className="hero__demo-label">Años</span>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>

      <motion.div className="hero__scroll-hint" {...fadeUp(2.0)}>
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          ↓
        </motion.span>
      </motion.div>
    </section>
  )
}
