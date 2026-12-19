
import { useEffect, useState } from 'react'
import {
  Menu,
  X,
  ArrowRight,
  ArrowUpRight,
  MessageCircle,
  Sparkles,
  Award,
  Heart,
  ShieldCheck,
  Star,
  MoveUpRight,
  ChevronDown,
} from 'lucide-react'

const WHATSAPP = '59176727968'

const products = [
  {
    name: 'Oro Dorado',
    type: 'Tradicional',
    category: 'COLECCIÓN CLÁSICA',
    description: 'El sabor clásico que reúne a la familia y mantiene viva la tradición.',
    image: '/images/oro-traidicional.jpeg',
    number: '01',
    tag: 'EL ORIGINAL',
  },
  {
    name: 'Oro Dorado',
    type: 'Chocolate',
    category: 'COLECCIÓN ESPECIAL',
    description: 'Una deliciosa combinación para quienes disfrutan el chocolate.',
    image: '/images/oro-chocolate.jpeg',
    number: '02',
    tag: 'IRRESISTIBLE',
  },
  {
    name: 'Dulce Navidad',
    type: 'Tradicional',
    category: 'EDICIÓN ESPECIAL',
    description: 'Una propuesta especial para compartir momentos inolvidables.',
    image: '/images/choco-chip.jpeg',
    number: '03',
    tag: 'MOMENTOS ÚNICOS',
  },
  {
    name: 'Choco Chip',
    type: 'Chocolate',
    category: 'COLECCIÓN ESPECIAL',
    description: 'El placer del chocolate en cada bocado. Especial para disfrutar.',
    image: '/images/oro-chocolate.jpeg',
    number: '04',
    tag: 'PURO PLACER',
  },
]

const features = [
  {
    icon: Award,
    number: '01',
    title: 'Calidad',
    description:
      'Una propuesta enfocada en ofrecer productos que merecen estar en tu mesa.',
  },
  {
    icon: Heart,
    number: '02',
    title: 'Tradición',
    description:
      'Sabores que acompañan las celebraciones y los momentos en familia.',
  },
  {
    icon: Sparkles,
    number: '03',
    title: 'Variedad',
    description:
      'Cuatro alternativas para disfrutar diferentes experiencias de sabor.',
  },
]

function whatsappLink(product = '') {
  const message = product
    ? `Hola, quisiera información sobre ${product} de ORO DORADO.`
    : 'Hola, quisiera conocer más sobre los productos ORO DORADO.'

  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`
}

function Reveal({ children, className = '', delay = 0 }) {
  return (
    <div
      className={`reveal ${className}`}
      style={{ '--delay': `${delay}ms` }}
    >
      {children}
    </div>
  )
}

function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  const links = [
    ['Inicio', '#inicio'],
    ['Nosotros', '#nosotros'],
    ['Productos', '#productos'],
    ['Calidad', '#calidad'],
    ['Contacto', '#contacto'],
  ]

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <a href="#inicio" className="brand" onClick={() => setOpen(false)}>
        <span className="brand-symbol">✦</span>
        <span className="brand-text">
          <strong>ORO DORADO</strong>
          <small>DISLOP · PANETONES</small>
        </span>
      </a>

      <nav className={`nav-links ${open ? 'active' : ''}`}>
        {links.map(([label, href]) => (
          <a key={href} href={href} onClick={() => setOpen(false)}>
            {label}
          </a>
        ))}
        <a
          className="nav-cta"
          href="#productos"
          onClick={() => setOpen(false)}
        >
          Explorar colección <ArrowUpRight size={15} />
        </a>
      </nav>

      <button
        className="menu-toggle"
        onClick={() => setOpen(!open)}
        aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
        aria-expanded={open}
      >
        {open ? <X /> : <Menu />}
      </button>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero" id="inicio">
      <div className="hero-bg" />
      <div className="hero-grid" />
      <div className="hero-glow hero-glow-one" />
      <div className="hero-glow hero-glow-two" />

      <div className="hero-content">
        <Reveal>
          <span className="eyebrow">
            <span className="eyebrow-line" />
            UNA EXPERIENCIA EXTRAORDINARIA
          </span>
        </Reveal>

        <Reveal delay={100}>
          <h1>
            El arte de
            <br />
            <span>compartir.</span>
            <br />
            El placer de
            <br />
            <span className="outlined-text">disfrutar.</span>
          </h1>
        </Reveal>

        <Reveal delay={200}>
          <p className="hero-description">
            Hay sabores que se disfrutan.
            <br />
            Y momentos que se convierten en recuerdos.
            <br />
            Descubre el universo ORO DORADO.
          </p>
        </Reveal>

        <Reveal delay={300}>
          <div className="hero-actions">
            <a href="#productos" className="btn-gold">
              Descubrir colección <ArrowUpRight size={18} />
            </a>
            <a href="#nosotros" className="btn-outline">
              Nuestra esencia <ArrowRight size={16} />
            </a>
          </div>
        </Reveal>

        <div className="hero-bottom">
          <span>DISLOP / BOLIVIA</span>
          <span>CALIDAD · TRADICIÓN · SABOR</span>
        </div>
      </div>

      <div className="hero-side">
        <span>ORO DORADO</span>
        <span className="side-line" />
        <span>EST. DISLOP</span>
      </div>

      <a href="#nosotros" className="scroll-indicator">
        <span className="scroll-circle">
          <ChevronDown size={15} />
        </span>
        <span>DESCUBRE LA EXPERIENCIA</span>
      </a>

      <div className="hero-index">01 / 05</div>
    </section>
  )
}


function Intro() {
  return (
    <section className="intro section-padding" id="nosotros">
      <div className="intro-top">
        <span className="eyebrow dark">
          <span className="eyebrow-line" />
          01 — NUESTRA ESENCIA
        </span>
        <span className="intro-decoration">✳</span>
      </div>

      <div className="intro-grid">

        {/* IMÁGENES DEL EQUIPO */}
        <Reveal className="intro-image-wrapper">
          <div className="intro-images">

            {/* Primera imagen */}
            <div className="intro-image">
              <img
                src="/images/trabajadores.jpeg"
                alt="Equipo de trabajo de DISLOP"
                loading="lazy"
              />
              <div className="intro-image-overlay" />
              <span className="intro-image-label">
                DISLOP · NUESTRO EQUIPO
              </span>
            </div>

            {/* Segunda imagen */}
            <div className="intro-image">
              <img
                src="/images/trabajadores2.jpeg"
                alt="Personal de DISLOP trabajando"
                loading="lazy"
              />
              <div className="intro-image-overlay" />
              <span className="intro-image-label">
                DISLOP · NUESTRO COMPROMISO
              </span>
            </div>

          </div>

          <div className="intro-image-number">01</div>
        </Reveal>

        {/* TEXTO DE PRESENTACIÓN */}
        <Reveal delay={150}>
          <div className="intro-copy">
            <span className="intro-mini-label">
              UNA HISTORIA DE ESFUERZO Y DEDICACIÓN
            </span>

            <h2>
              Detrás de cada sabor,
              <br />
              hay un <span>gran equipo.</span>
            </h2>

            <p>
              En DISLOP creemos que los mejores momentos se comparten.
              Por eso, detrás de ORO DORADO existe un equipo de personas
              que trabaja con dedicación para llevar a cada familia
              productos que acompañen sus celebraciones.
            </p>

            <p>
              Cada detalle representa nuestro compromiso con la calidad,
              la tradición y el placer de compartir.
            </p>

            <a href="#productos" className="dark-link">
              Descubre nuestros productos
              <ArrowUpRight size={17} />
            </a>
          </div>
        </Reveal>

      </div>

      {/* PIE DE SECCIÓN */}
      <div className="intro-bottom">
        <span>DISLOP</span>
        <span>EL VALOR DE NUESTRO EQUIPO</span>
        <span>ORO DORADO © 2026</span>
      </div>
    </section>
  )
}




/*function Intro() {
  return (
    <section className="intro section-padding" id="nosotros">
      <div className="intro-top">
        <span className="eyebrow dark">
          <span className="eyebrow-line" />
          01 — NUESTRA ESENCIA
        </span>
        <span className="intro-decoration">✳</span>
      </div>

      <div className="intro-grid">
        <Reveal>
          <h2>
            No es solamente
            <br />
            un panetón.
            <br />
            <span>Es una forma de compartir.</span>
          </h2>
        </Reveal>

        <Reveal delay={150}>
          <div className="intro-copy">
            <span className="intro-mini-label">UNA HISTORIA DE SABOR</span>
            <p>
              En DISLOP creemos que los mejores momentos se comparten.
              Por eso presentamos ORO DORADO, una línea de panetones
              pensada para acompañar celebraciones, reunir familias
              y crear recuerdos que permanecen.
            </p>
            <a href="#productos" className="dark-link">
              Explora nuestra colección <ArrowUpRight size={17} />
            </a>
          </div>
        </Reveal>
      </div>

      <div className="intro-bottom">
        <span>DISLOP</span>
        <span>EL PLACER DE COMPARTIR</span>
        <span>ORO DORADO © 2026</span>
      </div>
    </section>
  )
}*/

function Products() {
  return (
    <section className="products-section section-padding" id="productos">
      <div className="section-heading">
        <Reveal>
          <span className="eyebrow">
            <span className="eyebrow-line" />
            02 — NUESTRA COLECCIÓN
          </span>
          <h2>
            Un universo
            <br />
            de <span>sabor.</span>
          </h2>
          <p>Cuatro formas de transformar cada momento.</p>
        </Reveal>

        <Reveal delay={150}>
          <div className="collection-counter">
            <span>04</span>
            <small>EXPERIENCIAS<br />PARA DISFRUTAR</small>
          </div>
        </Reveal>
      </div>

      <div className="products-grid">
        {products.map((product, index) => (
          <Reveal key={product.number} delay={index * 100}>
            <article className="product-card">
              <div className="product-image">
                <img
                  src={product.image}
                  alt={`${product.name} ${product.type}`}
                  loading="lazy"
                />

                <div className="product-image-shade" />
                <span className="product-number">{product.number}</span>
                <span className="product-tag">{product.tag}</span>

                <a
                  href={whatsappLink(`${product.name} ${product.type}`)}
                  target="_blank"
                  rel="noreferrer"
                  className="product-arrow"
                  aria-label={`Consultar ${product.name} ${product.type}`}
                >
                  <ArrowUpRight size={23} />
                </a>

                <div className="product-image-caption">
                  ORO DORADO <span>®</span>
                </div>
              </div>

              <div className="product-info">
                <span className="product-category">{product.category}</span>
                <div className="product-title-row">
                  <div>
                    <h3>{product.name}</h3>
                    <span className="product-type">{product.type}</span>
                  </div>
                  <span className="product-index">{product.number}</span>
                </div>

                <p>{product.description}</p>

                <a
                  href={whatsappLink(`${product.name} ${product.type}`)}
                  target="_blank"
                  rel="noreferrer"
                  className="product-link"
                >
                  Consultar producto <ArrowRight size={16} />
                </a>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      <div className="products-footer">
        <span>LA EXCELENCIA ESTÁ EN CADA DETALLE.</span>
        <span>ORO DORADO — DISLOP</span>
      </div>
    </section>
  )
}

function Quality() {
  return (
    <section className="quality section-padding" id="calidad">
      <div className="quality-background-glow" />

      <Reveal>
        <div className="quality-heading">
          <span className="eyebrow">
            <span className="eyebrow-line" />
            03 — NUESTRA PROMESA
          </span>

          <h2>
            Diseñados para compartir.
            <br />
            <span>Hechos para recordar.</span>
          </h2>

          <p>
            Nuestra esencia está en los pequeños detalles que hacen
            extraordinarios los grandes momentos.
          </p>
        </div>
      </Reveal>

      <div className="features-grid">
        {features.map((feature, index) => {
          const Icon = feature.icon

          return (
            <Reveal key={feature.title} delay={index * 120}>
              <div className="feature">
                <div className="feature-top">
                  <span>{feature.number}</span>
                  <Icon size={27} strokeWidth={1.3} />
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
                <div className="feature-line" />
              </div>
            </Reveal>
          )
        })}
      </div>

      <div className="quality-statement">
        <span>ORO DORADO</span>
        <span>UNA TRADICIÓN QUE NOS UNE.</span>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section className="contact section-padding" id="contacto">
      <div className="contact-glow" />

      <Reveal>
        <span className="eyebrow contact-eyebrow">
          <span className="eyebrow-line" />
          04 — CONECTEMOS
          <span className="eyebrow-line" />
        </span>

        <div className="contact-symbol">✦</div>

        <h2>
          Los mejores momentos
          <br />
          <span>comienzan compartiendo.</span>
        </h2>

        <p>
          Descubre nuestros productos y encuentra tu favorito.
          Estamos listos para atenderte.
        </p>

        <a
          className="btn-gold contact-button"
          href={whatsappLink()}
          target="_blank"
          rel="noreferrer"
        >
          <MessageCircle size={19} />
          Hablemos por WhatsApp
          <ArrowUpRight size={17} />
        </a>
      </Reveal>

      <div className="contact-decoration">ORO</div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <a href="#inicio" className="brand footer-brand">
        <span className="brand-symbol">✦</span>
        <span className="brand-text">
          <strong>ORO DORADO</strong>
          <small>DISLOP · PANETONES</small>
        </span>
      </a>

      <div className="footer-center">
        <span>UNA TRADICIÓN PARA COMPARTIR.</span>
        <small>© 2026 DISLOP. TODOS LOS DERECHOS RESERVADOS.</small>
      </div>

      <a href="#inicio" className="back-top">
        VOLVER ARRIBA <MoveUpRight size={15} />
      </a>
    </footer>
  )
}

function FloatingWhatsApp() {
  return (
    <a
      className="floating-whatsapp"
      href={whatsappLink()}
      target="_blank"
      rel="noreferrer"
      aria-label="Contactar por WhatsApp"
    >
      <MessageCircle size={23} />
      <span>Hablemos</span>
    </a>
  )
}

export default function App() {
  useEffect(() => {
    const elements = document.querySelectorAll('.reveal')

    if (!('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('visible'))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12 }
    )

    elements.forEach((element) => observer.observe(element))

    return () => observer.disconnect()
  }, [])

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Intro />
        <Products />
        <Quality />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  )
}
