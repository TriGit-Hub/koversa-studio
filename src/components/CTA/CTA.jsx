import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { useMagneticButton } from '../../hooks/useMagneticButton'
import './CTA.css'

export default function CTA() {
  const sectionRef = useRef(null)
  const inView = useInView(sectionRef, { once: true, margin: '-80px' })
  const magnetRef = useMagneticButton(0.4)

  return (
    <section className="cta" ref={sectionRef}>
      <div className="cta__glow" />
      <div className="cta__inner">
        <motion.span
          className="cta__eyebrow"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          ¿Hablamos?
        </motion.span>

        <motion.h2
          className="cta__title"
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
        >
          Tu primera web
          <br />
          empieza hoy.
        </motion.h2>

        <motion.p
          className="cta__sub"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.25 }}
        >
          Escríbenos por WhatsApp. Sin formularios complicados, sin espera.
          <br />
          Respondemos el mismo día.
        </motion.p>

        <motion.div
          className="cta__btn-wrap"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, ease: [0.34, 1.56, 0.64, 1], delay: 0.4 }}
        >
          <div ref={magnetRef} className="cta__magnet">
            <a
              href="https://wa.me/50377416849?text=Hola%2C%20quiero%20una%20landing%20page%20para%20mi%20negocio"
              className="cta__btn"
              target="_blank"
              rel="noreferrer"
            >
              <span className="cta__btn-icon">💬</span>
              Escribir por WhatsApp
            </a>
          </div>
        </motion.div>

        <motion.p
          className="cta__disclaimer"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          Sin compromiso. Primera consulta gratis.
        </motion.p>
      </div>
    </section>
  )
}
