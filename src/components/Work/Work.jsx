import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import './Work.css'

const demos = [
  {
    id: 'clinica',
    label: 'Clínica · Salud',
    title: 'Clínica Serrano',
    desc: 'Landing médica con hero de alto impacto, estadísticas animadas y formulario de cita.',
    color: '#2997ff',
    bg: '#f5f9ff',
    available: true,
    tag: 'Demo activa',
    url: 'https://clinica-demo-two.vercel.app/',
  },
  {
    id: 'restaurante',
    label: 'Restaurante · Gastronomía',
    title: 'Restaurante La Ceiba',
    desc: 'Experiencia visual que muestra el menú, ambiente y reservaciones al instante.',
    color: '#ff9f0a',
    bg: '#fffaf3',
    available: true,
    tag: 'Demo activa',
    url: 'https://restaurante-demo-eight.vercel.app/',
  },
  {
    id: 'abogado',
    label: 'Abogado · Legal',
    title: 'Lic. Mendoza & Asociados',
    desc: 'Perfil profesional austero y confiable para un despacho jurídico boutique.',
    color: '#a78bfa',
    bg: '#f8f6ff',
    available: false,
    tag: 'Próximamente',
  },
]

function DemoCard({ demo, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <motion.div
      ref={ref}
      className="work__card"
      initial={{ y: 60, opacity: 0 }}
      animate={inView ? { y: 0, opacity: 1 } : {}}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: index * 0.1 }}
      whileHover={{ y: -6 }}
      style={{ '--demo-color': demo.color, '--demo-bg': demo.bg }}
    >
      <div className="work__card-preview">
        <div className="work__card-preview-inner">
          <div className="work__card-chrome">
            <span className="work__dot" />
            <span className="work__dot" />
            <span className="work__dot" />
            <span className="work__card-url">{demo.id}.com</span>
          </div>
          <div className="work__card-screen">
            <div className="work__card-glow" />
            <div className="work__card-nav-mock">
              <span className="work__card-nav-logo">{demo.title}</span>
            </div>
            <div className="work__card-hero-mock">
              <div className="work__card-line work__card-line--h1" />
              <div className="work__card-line work__card-line--h2" />
              <div className="work__card-line work__card-line--sub" />
              <div className="work__card-line work__card-line--sub2" />
              <div className="work__card-pill-mock" />
            </div>
          </div>
        </div>
      </div>

      <div className="work__card-info">
        <div className="work__card-top">
          <span className="work__card-label">{demo.label}</span>
          <span className={`work__card-tag ${demo.available ? 'work__card-tag--live' : ''}`}>
            {demo.tag}
          </span>
        </div>
        <h3 className="work__card-title">{demo.title}</h3>
        <p className="work__card-desc">{demo.desc}</p>
        {demo.available && (
          <a href={demo.url} target="_blank" rel="noopener noreferrer" className="work__card-link">
            Ver demo completa →
          </a>
        )}
      </div>
    </motion.div>
  )
}

export default function Work() {
  const titleRef = useRef(null)
  const inView = useInView(titleRef, { once: true, margin: '-80px' })

  return (
    <section className="work" id="work">
      <div className="work__inner">
        <div className="work__header" ref={titleRef}>
          <motion.span
            className="work__eyebrow"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            Demos
          </motion.span>
          <motion.h2
            className="work__title"
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            Así se ve una web
            <br />
            hecha con cuidado.
          </motion.h2>
          <motion.p
            className="work__sub"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Cada demo es 100% personalizada para el rubro. Sin plantillas ni atajos.
          </motion.p>
        </div>

        <div className="work__grid">
          {demos.map((d, i) => (
            <DemoCard key={d.id} demo={d} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
