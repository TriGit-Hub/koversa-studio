import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import './Showcase.css'

const CARD_W = 360
const CARD_GAP = 28

const features = [
  {
    number: '01',
    eyebrow: 'Velocidad',
    title: 'Carga en milisegundos.',
    desc: 'Cero peso innecesario. Tu landing carga en instantes — y Google lo recompensa en el ranking.',
    color: '#2997ff',
    demo: 'medical',
  },
  {
    number: '02',
    eyebrow: 'Animaciones',
    title: 'Que detienen el scroll.',
    desc: 'Scroll reveals, tilt 3D, transiciones fluidas — experiencias que el cliente recuerda.',
    color: '#ff6b35',
    demo: 'restaurant',
  },
  {
    number: '03',
    eyebrow: 'Visibilidad',
    title: 'En Google desde el día uno.',
    desc: 'Meta tags, Open Graph y velocidad optimizada. Apareces donde tus clientes te buscan.',
    color: '#f59e0b',
    demo: 'mechanic',
  },
  {
    number: '04',
    eyebrow: 'Propiedad',
    title: 'El código es tuyo.',
    desc: 'Sin plataformas intermediarias. Sin licencias mensuales. Tu web, tu código, en tu hosting.',
    color: '#6366f1',
    demo: 'lawyer',
  },
]

/* ─── Demo: Clínica médica ─── */
function DemoMedical({ color }) {
  return (
    <>
      <div className="sc-nav">
        <span className="sc-nav__brand">Clínica Serrano</span>
        <div className="sc-nav__links"><span>Servicios</span><span>Médicos</span><span>Contacto</span></div>
      </div>
      <div className="sc-hero" style={{ background: '#fff' }}>
        <div className="sc-hero__glow" style={{ background: `radial-gradient(ellipse, ${color}22 0%, transparent 65%)` }} />
        <div className="sc-eyebrow" style={{ color }}>Especialistas certificados</div>
        <div className="sc-h1">Su salud,<br /><span style={{ color }}>en manos expertas</span></div>
        <div className="sc-actions">
          <span className="sc-pill" style={{ background: color }}>Agendar cita →</span>
          <span className="sc-pill sc-pill--ghost">Servicios</span>
        </div>
      </div>
      <div className="sc-stats">
        <div className="sc-stat"><span className="sc-stat__num" style={{ color }}>15+</span><span className="sc-stat__label">Especialistas</span></div>
        <div className="sc-stat"><span className="sc-stat__num" style={{ color }}>8k+</span><span className="sc-stat__label">Pacientes</span></div>
        <div className="sc-stat"><span className="sc-stat__num" style={{ color }}>20</span><span className="sc-stat__label">Años</span></div>
      </div>
    </>
  )
}

/* ─── Demo: Restaurante (Mezquite) ─── */
function DemoRestaurant({ color }) {
  return (
    <>
      <div className="sc-nav" style={{ background: '#0d1a12' }}>
        <span className="sc-nav__brand" style={{ color: '#e8f5e0' }}>🌿 Mezquite</span>
        <div className="sc-nav__links" style={{ color: '#6b8f71' }}><span>Menú</span><span>Sucursales</span><span>Reservar</span></div>
      </div>
      <div className="sc-resto-img" style={{ background: `linear-gradient(145deg, #0d1a12 0%, ${color}28 100%)` }}>
        <div className="sc-resto-img__bar" style={{ background: `linear-gradient(to top, #0d1a12cc, transparent)` }}>
          <span className="sc-resto-img__dish" style={{ color: '#e8f5e0' }}>Sabores que<br />cuentan historias</span>
          <span className="sc-resto-img__badge" style={{ background: `${color}30`, color }}>✦ Cocina Mexicana</span>
        </div>
        <span className="sc-resto-img__reserve sc-pill" style={{ background: color }}>Ver Menú →</span>
      </div>
      <div className="sc-resto-cats" style={{ background: '#0d1a12', borderTopColor: `${color}22` }}>
        {['Tacos', 'Burritos', 'Bebidas', 'Postres', 'Combos'].map(c => (
          <span key={c} className="sc-resto-cat" style={{ color: '#6b8f71', borderRightColor: `${color}22` }}>{c}</span>
        ))}
      </div>
      <div className="sc-resto-footer" style={{ background: '#0d1a12', borderTopColor: `${color}22` }}>
        <span className="sc-resto-hours" style={{ color: '#4a6b50' }}>Mar–Dom · 13:00–22:00</span>
        <span style={{ color, fontSize: '9px', fontWeight: 700 }}>Reservar mesa →</span>
      </div>
    </>
  )
}

/* ─── Demo: Taller mecánico ─── */
function DemoMechanic({ color }) {
  const services = [
    { emoji: '🔧', label: 'Frenos' },
    { emoji: '⚙️', label: 'Motor' },
    { emoji: '❄️', label: 'A/C' },
    { emoji: '🚗', label: 'Llantas' },
  ]
  return (
    <>
      <div className="sc-nav" style={{ background: '#f0f0f0' }}>
        <span className="sc-nav__brand" style={{ color: '#111' }}>Taller Ramos</span>
        <div className="sc-nav__links"><span>Servicios</span><span>Cotizar</span><span>Ubicación</span></div>
      </div>
      <div className="sc-mech-hero" style={{ background: '#f8f8f8' }}>
        <div className="sc-mech-badge" style={{ background: `${color}18`, color }}>⚡ Servicio express</div>
        <div className="sc-mech-h1" style={{ color: '#111' }}>
          Tu auto,<br /><span style={{ color }}>siempre listo</span>
        </div>
        <span className="sc-pill" style={{ background: color }}>Cotizar ahora →</span>
      </div>
      <div className="sc-mech-grid">
        {services.map(s => (
          <div key={s.label} className="sc-mech-service">
            <div className="sc-mech-icon" style={{ background: `${color}14` }}>{s.emoji}</div>
            <span className="sc-mech-label">{s.label}</span>
          </div>
        ))}
      </div>
    </>
  )
}

/* ─── Demo: Despacho de abogados ─── */
function DemoLawyer({ color }) {
  const areas = ['Derecho corporativo', 'Derecho familiar', 'Laboral']
  return (
    <>
      <div className="sc-nav">
        <span className="sc-nav__brand">Lic. Martínez</span>
        <div className="sc-nav__links"><span>Servicios</span><span>Casos</span><span>Contacto</span></div>
      </div>
      <div className="sc-law-hero">
        <div className="sc-law-badge" style={{ color, borderColor: `${color}35` }}>+200 casos exitosos</div>
        <div className="sc-law-h1">Defensa legal<br /><span style={{ color }}>con resultados</span></div>
        <span className="sc-pill" style={{ background: color }}>Consulta gratis →</span>
      </div>
      <div className="sc-law-areas">
        {areas.map(a => (
          <div key={a} className="sc-law-area">
            <span className="sc-law-check" style={{ color }}>✓</span>
            <span className="sc-law-area__name">{a}</span>
          </div>
        ))}
      </div>
    </>
  )
}

const demoMap = {
  medical: DemoMedical,
  restaurant: DemoRestaurant,
  mechanic: DemoMechanic,
  lawyer: DemoLawyer,
}

const urlMap = {
  medical: 'clinica-demo-two.vercel.app',
  restaurant: 'mezquite.vercel.app',
  mechanic: 'tallerramos.com',
  lawyer: 'licmartinez.com',
}

const liveMap = {
  medical: 'https://clinica-demo-two.vercel.app/',
  restaurant: 'https://restaurante-demo-eight.vercel.app/',
}

/* ─── Browser shell + demo content ─── */
function DemoBrowser({ feature }) {
  const Demo = demoMap[feature.demo]
  const liveUrl = liveMap[feature.demo]

  const browser = (
    <div className={`sc-browser${liveUrl ? ' sc-browser--live' : ''}`}>
      <div className="sc-browser__chrome">
        <div className="sc-browser__dots">
          <span className="sc-bdot sc-bdot--r" />
          <span className="sc-bdot sc-bdot--y" />
          <span className="sc-bdot sc-bdot--g" />
        </div>
        <div className="sc-browser__url">{urlMap[feature.demo]}</div>
      </div>
      <Demo color={feature.color} />
    </div>
  )

  return liveUrl ? (
    <a href={liveUrl} target="_blank" rel="noopener noreferrer" className="sc-browser-link">
      {browser}
    </a>
  ) : browser
}

/* ─── Carousel card ─── */
function CarouselCard({ feature, scrollYProgress, index }) {
  const total = features.length
  const cardCenter = index / (total - 1)

  const distance = useTransform(scrollYProgress, p =>
    Math.abs((p - cardCenter) * (total - 1))
  )
  const scale = useTransform(distance, [0, 0.5, 1.5], [1, 0.93, 0.86])
  const opacity = useTransform(distance, [0, 0.6, 1.4], [1, 0.45, 0.15])

  return (
    <motion.div className="sc-card" style={{ scale, opacity }}>
      <DemoBrowser feature={feature} />
    </motion.div>
  )
}

/* ─── Feature info below carousel ─── */
function FeatureInfo({ feature, scrollYProgress, index }) {
  const total = features.length
  const cardCenter = index / (total - 1)

  const distance = useTransform(scrollYProgress, p =>
    Math.abs((p - cardCenter) * (total - 1))
  )
  const opacity = useTransform(distance, [0, 0.35, 0.65], [1, 0.15, 0])
  const y = useTransform(distance, [0, 0.65], [0, 12])

  return (
    <motion.div
      className="sc-info"
      style={{ opacity, y, '--feat-color': feature.color }}
    >
      <span className="sc-info__num">{feature.number}</span>
      <span className="sc-info__eyebrow">{feature.eyebrow}</span>
      <h3 className="sc-info__title">{feature.title}</h3>
      <p className="sc-info__desc">{feature.desc}</p>
    </motion.div>
  )
}

/* ─── Progress dot ─── */
function ProgressDot({ scrollYProgress, index }) {
  const total = features.length
  const cardCenter = index / (total - 1)

  const distance = useTransform(scrollYProgress, p =>
    Math.abs((p - cardCenter) * (total - 1))
  )
  const scaleVal = useTransform(distance, [0, 0.5], [1.3, 0.7])
  const opacityVal = useTransform(distance, [0, 0.6, 1], [1, 0.5, 0.25])

  return (
    <motion.span
      className="sc-progress-dot"
      style={{ scale: scaleVal, opacity: opacityVal, backgroundColor: features[index].color }}
    />
  )
}

/* ─── Section ─── */
export default function Showcase() {
  const containerRef = useRef(null)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  })

  const trackX = useTransform(
    scrollYProgress,
    [0, 1],
    [0, -(features.length - 1) * (CARD_W + CARD_GAP)]
  )

  return (
    <section ref={containerRef} className="showcase" id="showcase">
      <div className="showcase__sticky">

        <div className="showcase__header">
          <span className="showcase__label">Por qué funciona</span>
          <h2 className="showcase__title">
            Una web que se siente{' '}
            <span className="showcase__title-accent">diferente.</span>
          </h2>
        </div>

        <div className="showcase__track-outer">
          <motion.div className="showcase__track" style={{ x: trackX }}>
            {features.map((f, i) => (
              <CarouselCard key={f.number} feature={f} scrollYProgress={scrollYProgress} index={i} />
            ))}
          </motion.div>
        </div>

        <div className="showcase__info-stack">
          {features.map((f, i) => (
            <FeatureInfo key={f.number} feature={f} scrollYProgress={scrollYProgress} index={i} />
          ))}
        </div>

        <div className="showcase__progress">
          {features.map((_, i) => (
            <ProgressDot key={i} scrollYProgress={scrollYProgress} index={i} />
          ))}
        </div>

      </div>
    </section>
  )
}
