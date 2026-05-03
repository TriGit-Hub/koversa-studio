import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { useTilt } from '../../hooks/useTilt'
import './WhyKonversa.css'

const features = [
  {
    icon: '⚡',
    title: 'Hecho a medida, no en plantillas',
    desc: 'Sin páginas drag-and-drop ni plantillas genéricas. Código real, rendimiento real. Tu web carga rápido y se ve exactamente como la diseñamos.',
    tag: 'vs constructores de arrastre',
  },
  {
    icon: '🎯',
    title: 'Diseño que convierte',
    desc: 'Cada sección tiene un propósito: llevarte del primer scroll al contacto. No decoramos, estrategizamos.',
    tag: 'Orientado a resultados',
  },
  {
    icon: '🚀',
    title: 'Entrega en días, no semanas',
    desc: 'Proceso ágil y comunicación directa. Sin reuniones interminables, sin correos perdidos. Tu web lista en 4–8 días.',
    tag: '4–8 días hábiles',
  },
]

function TiltCard({ feature, index }) {
  const ref = useTilt(10)
  const wrapRef = useRef(null)
  const inView = useInView(wrapRef, { once: true, margin: '-80px' })

  return (
    <motion.div
      ref={wrapRef}
      initial={{ y: 60, opacity: 0 }}
      animate={inView ? { y: 0, opacity: 1 } : {}}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: index * 0.12 }}
    >
      <div ref={ref} className="why__card">
        <div className="why__card-top">
          <span className="why__icon">{feature.icon}</span>
          <span className="why__tag">{feature.tag}</span>
        </div>
        <h3 className="why__card-title">{feature.title}</h3>
        <p className="why__card-desc">{feature.desc}</p>
        <div className="why__card-shine" />
      </div>
    </motion.div>
  )
}

export default function WhyKonversa() {
  const titleRef = useRef(null)
  const inView = useInView(titleRef, { once: true, margin: '-80px' })

  return (
    <section className="why" id="why">
      <div className="why__inner">
        <div className="why__header" ref={titleRef}>
          <motion.span
            className="why__eyebrow"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            Por qué Konversa
          </motion.span>
          <motion.h2
            className="why__title"
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          >
            Tu web debería ser tan buena
            <br />
            como tu negocio.
          </motion.h2>
          <motion.p
            className="why__sub"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          >
            La mayoría de las webs de negocios locales se ven como 2012.
            Nosotros cambiamos eso.
          </motion.p>
        </div>

        <div className="why__grid">
          {features.map((f, i) => (
            <TiltCard key={f.title} feature={f} index={i} />
          ))}
        </div>

        <div className="why__compare">
          <motion.div
            className="why__compare-inner"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="why__compare-col why__compare-col--them">
              <h4>Constructor drag-and-drop</h4>
              <ul>
                <li>✗ Plantillas genéricas</li>
                <li>✗ Carga lenta</li>
                <li>✗ Sin control de código</li>
                <li>✗ Se ve igual que el resto</li>
              </ul>
            </div>
            <div className="why__compare-divider">vs</div>
            <div className="why__compare-col why__compare-col--us">
              <h4>Con Konversa Studio</h4>
              <ul>
                <li>✓ Diseño 100% personalizado</li>
                <li>✓ Código propio — ultra rápido</li>
                <li>✓ Código limpio y tuyo</li>
                <li>✓ Único en tu rubro</li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
