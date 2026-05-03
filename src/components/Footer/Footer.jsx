import Logo from '../Logo/Logo'
import './Footer.css'

const socials = [
  { label: 'Instagram', href: 'https://instagram.com/konversastudio' },
  { label: 'TikTok', href: 'https://tiktok.com/@konversastudio' },
  { label: 'LinkedIn', href: 'https://linkedin.com/company/konversastudio' },
]

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__top">
          <div className="footer__brand">
            <div className="footer__logo">
              <Logo size={34} />
              <span className="footer__logo-text">konversa studio</span>
            </div>
            <p className="footer__tagline">
              Tu primera presencia web, hecha a tu medida.
            </p>
            <p className="footer__location">📍 El Salvador</p>
          </div>

          <div className="footer__links">
            <div className="footer__col">
              <h4 className="footer__col-title">Servicios</h4>
              <ul>
                <li><a href="#pricing">Paquete Despega</a></li>
                <li><a href="#pricing">Paquete Konversa</a></li>
                <li><a href="#work">Ver demos</a></li>
              </ul>
            </div>
            <div className="footer__col">
              <h4 className="footer__col-title">Empresa</h4>
              <ul>
                <li><a href="#why">Por qué nosotros</a></li>
                <li><a href="#process">Cómo trabajamos</a></li>
                <li>
                  <a
                    href="https://wa.me/50377416849"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Contacto
                  </a>
                </li>
              </ul>
            </div>
            <div className="footer__col">
              <h4 className="footer__col-title">Síguenos</h4>
              <ul>
                {socials.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noreferrer">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <p className="footer__copy">
            © {new Date().getFullYear()} Konversa Studio. Todos los derechos reservados.
          </p>
          <p className="footer__credit">
            Hecho con cuidado por{' '}
            <span className="footer__credit-mark">Konversa Studio</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
