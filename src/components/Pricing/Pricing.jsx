import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import './Pricing.css'

const plans = [
  {
    name: 'Despega',
    price: '$149',
    desc: 'Para emprendedores que necesitan presencia web ya.',
    features: [
      'Landing de 1 sección hero + contacto',
      'Diseño 100% personalizado',
      'Formulario conectado a WhatsApp',
      'Dominio + hosting 1 año (opcional)',
      'Entrega en 4–5 días hábiles',
      '1 ronda de revisiones',
      'Diseño responsive (móvil + desktop)',
    ],
    cta: 'Quiero Despegar →',
    featured: false,
  },
  {
    name: 'Konversa',
    price: '$299',
    desc: 'La experiencia completa para convertir visitas en clientes.',
    features: [
      'Landing completa de 4–5 secciones',
      'Diseño moderno con animaciones',
      'SEO básico (meta tags, velocidad)',
      'WhatsApp + formulario de correo',
      'Dominio + hosting 1 año incluido',
      'Entrega en 7–8 días hábiles',
      '2 rondas de revisiones',
      'Diseño responsive + dark mode',
      'Google Analytics incluido',
    ],
    cta: 'Quiero Konversa →',
    featured: true,
  },
]

export default function Pricing() {
  const titleRef = useRef(null)
  const inView = useInView(titleRef, { once: true, margin: '-80px' })

  return (
    <section className="pricing" id="pricing">
      <div className="pricing__inner">
        <div className="pricing__header" ref={titleRef}>
          <motion.span
            className="pricing__eyebrow"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            Precios
          </motion.span>
          <motion.h2
            className="pricing__title"
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            Dos paquetes, sin letra pequeña.
          </motion.h2>
          <motion.p
            className="pricing__sub"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Precios fijos en dólares. Sin sorpresas, sin pagos recurrentes ocultos.
          </motion.p>
        </div>

        <div className="pricing__grid">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              className={`pricing__card ${plan.featured ? 'pricing__card--featured' : ''}`}
              initial={{ y: 60, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: i * 0.15 }}
            >
              {plan.featured && (
                <div className="pricing__badge">Más popular</div>
              )}

              <div className="pricing__plan-name">{plan.name}</div>
              <div className="pricing__price">
                {plan.price}
                <span className="pricing__price-note"> USD</span>
              </div>
              <p className="pricing__desc">{plan.desc}</p>

              <div className="pricing__divider" />

              <ul className="pricing__features">
                {plan.features.map((f) => (
                  <li key={f} className="pricing__feature">
                    <span className="pricing__check">✓</span>
                    {f}
                  </li>
                ))}
              </ul>

              <a
                href="https://wa.me/50377416849?text=Hola%2C%20me%20interesa%20el%20paquete"
                className={`pricing__cta ${plan.featured ? 'pricing__cta--primary' : 'pricing__cta--ghost'}`}
                target="_blank"
                rel="noreferrer"
              >
                {plan.cta}
              </a>
            </motion.div>
          ))}
        </div>

        <motion.p
          className="pricing__note"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          ¿Necesitas algo diferente? Escríbenos y armamos algo a tu medida.
        </motion.p>
      </div>
    </section>
  )
}
