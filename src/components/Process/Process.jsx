import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import './Process.css'

const steps = [
  {
    number: '01',
    icon: '💬',
    title: 'Hablamos',
    desc: 'Cuéntanos tu negocio, tu público y lo que necesitas. 15 minutos por WhatsApp es suficiente.',
  },
  {
    number: '02',
    icon: '🎨',
    title: 'Diseñamos',
    desc: 'Definimos el look, colores y contenido de tu web. Te mostramos una propuesta visual antes de construir.',
  },
  {
    number: '03',
    icon: '⚡',
    title: 'Construimos',
    desc: 'Diseño propio, pixel a pixel. Sin atajos ni copias. Te compartimos el avance en tiempo real.',
  },
  {
    number: '04',
    icon: '🚀',
    title: 'Entregamos',
    desc: 'Tu web live, con dominio y hosting configurado. Y si algo necesita ajuste, estamos aquí.',
  },
]

function Step({ step, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <motion.div
      ref={ref}
      className="process__step"
      initial={{ x: -40, opacity: 0 }}
      animate={inView ? { x: 0, opacity: 1 } : {}}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: index * 0.12 }}
    >
      <div className="process__step-number">{step.number}</div>
      <div className="process__step-card">
        <div className="process__step-icon">{step.icon}</div>
        <h3 className="process__step-title">{step.title}</h3>
        <p className="process__step-desc">{step.desc}</p>
      </div>
    </motion.div>
  )
}

export default function Process() {
  const titleRef = useRef(null)
  const inView = useInView(titleRef, { once: true, margin: '-80px' })

  return (
    <section className="process" id="process">
      <div className="process__inner">
        <div className="process__header" ref={titleRef}>
          <motion.span
            className="process__eyebrow"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            Cómo trabajamos
          </motion.span>
          <motion.h2
            className="process__title"
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            Simple, rápido
            <br />y sin sorpresas.
          </motion.h2>
        </div>

        <div className="process__timeline">
          <div className="process__line">
            <motion.div
              className="process__line-fill"
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            />
          </div>
          <div className="process__steps">
            {steps.map((step, i) => (
              <Step key={step.number} step={step} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
