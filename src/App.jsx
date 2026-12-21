
import { useEffect, useState, useRef } from 'react'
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


function MeteorEffect() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    if (reducedMotion) return

    let animationFrame
    let particles = []
    let width = window.innerWidth
    let height = window.innerHeight
    let startTime = null

    const duration = 2300

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight

      const dpr = Math.min(window.devicePixelRatio || 1, 2)

      canvas.width = width * dpr
      canvas.height = height * dpr

      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()
    window.addEventListener('resize', resize)

    const random = (min, max) =>
      Math.random() * (max - min) + min

    const drawMeteor = (x, y, progress) => {
      const angle = Math.PI * 0.75

      ctx.save()
      ctx.translate(x, y)
      ctx.rotate(angle)

      // Resplandor exterior
      const glow = ctx.createRadialGradient(
        0, 0, 2,
        0, 0, 100
      )

      glow.addColorStop(0, 'rgba(255,245,190,.9)')
      glow.addColorStop(.15, 'rgba(255,155,40,.4)')
      glow.addColorStop(.5, 'rgba(255,75,10,.12)')
      glow.addColorStop(1, 'transparent')

      ctx.fillStyle = glow
      ctx.beginPath()
      ctx.arc(0, 0, 100, 0, Math.PI * 2)
      ctx.fill()

      // Estela principal de fuego
      const tail = ctx.createLinearGradient(0, 0, -340, 0)

      tail.addColorStop(0, 'rgba(255,255,235,1)')
      tail.addColorStop(.08, 'rgba(255,220,130,.95)')
      tail.addColorStop(.25, 'rgba(255,135,35,.8)')
      tail.addColorStop(.55, 'rgba(255,75,12,.3)')
      tail.addColorStop(1, 'rgba(255,40,0,0)')

      ctx.fillStyle = tail
      ctx.beginPath()
      ctx.moveTo(-5, -5)
      ctx.quadraticCurveTo(-120, -30, -340, 0)
      ctx.quadraticCurveTo(-120, 30, -5, 5)
      ctx.closePath()
      ctx.fill()

      // Segunda capa de fuego
      ctx.shadowColor = '#ff8b24'
      ctx.shadowBlur = 30

      const innerTail = ctx.createLinearGradient(0, 0, -230, 0)
      innerTail.addColorStop(0, '#fffbdc')
      innerTail.addColorStop(.15, '#ffc34d')
      innerTail.addColorStop(.5, 'rgba(255,95,15,.6)')
      innerTail.addColorStop(1, 'transparent')

      ctx.fillStyle = innerTail
      ctx.beginPath()
      ctx.moveTo(-8, -3)
      ctx.quadraticCurveTo(-100, -12, -230, 0)
      ctx.quadraticCurveTo(-100, 12, -8, 3)
      ctx.fill()

      ctx.shadowBlur = 0

      // Núcleo rocoso irregular
      const rockGradient = ctx.createRadialGradient(
        -3, -5, 1,
        0, 0, 23
      )

      rockGradient.addColorStop(0, '#fff8db')
      rockGradient.addColorStop(.25, '#ffcc70')
      rockGradient.addColorStop(.55, '#a94b20')
      rockGradient.addColorStop(.85, '#46251a')
      rockGradient.addColorStop(1, '#17110e')

      ctx.shadowColor = '#ffb344'
      ctx.shadowBlur = 25
      ctx.fillStyle = rockGradient

      ctx.beginPath()
      ctx.moveTo(23, 0)
      ctx.lineTo(13, -12)
      ctx.lineTo(1, -18)
      ctx.lineTo(-12, -12)
      ctx.lineTo(-20, -3)
      ctx.lineTo(-15, 10)
      ctx.lineTo(-3, 17)
      ctx.lineTo(13, 11)
      ctx.closePath()
      ctx.fill()

      ctx.shadowBlur = 0

      // Superficie incandescente
      ctx.fillStyle = 'rgba(255,180,70,.7)'
      ctx.beginPath()
      ctx.arc(7, -5, 5, 0, Math.PI * 2)
      ctx.fill()

      ctx.restore()
    }

    const createParticles = (x, y) => {
      for (let i = 0; i < 5; i++) {
        particles.push({
          x: x + random(-8, 8),
          y: y + random(-8, 8),
          vx: random(-7, 2),
          vy: random(-2, 7),
          size: random(1, 4),
          life: 1,
          decay: random(.018, .045),
          color: Math.random() > .5 ? '#ffb347' : '#ff6326',
        })
      }
    }

    const drawParticles = () => {
      particles.forEach((p) => {
        p.x += p.vx
        p.y += p.vy
        p.life -= p.decay

        ctx.globalAlpha = Math.max(0, p.life)
        ctx.fillStyle = p.color
        ctx.shadowColor = p.color
        ctx.shadowBlur = 12

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fill()
      })

      ctx.globalAlpha = 1
      ctx.shadowBlur = 0

      particles = particles.filter(p => p.life > 0)
    }

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp

      const elapsed = timestamp - startTime
      const progress = Math.min(elapsed / duration, 1)

      ctx.clearRect(0, 0, width, height)

      // Movimiento diagonal
      const x = width * 1.08 - width * 1.22 * progress
      const y = -height * .08 + height * 1.16 * progress

      // Aceleración progresiva
      const eased = progress * progress * (3 - 2 * progress)

      const meteorX = width * 1.08 - width * 1.22 * eased
      const meteorY = -height * .08 + height * 1.16 * eased

      if (progress < .96) {
        drawMeteor(meteorX, meteorY, progress)
        createParticles(meteorX, meteorY)
      }

      drawParticles()

      // Destello al salir de pantalla
      if (progress > .88) {
        const flashProgress = (progress - .88) / .12
        const opacity = Math.sin(flashProgress * Math.PI) * .55

        const flash = ctx.createRadialGradient(
          meteorX, meteorY, 0,
          meteorX, meteorY, 220
        )

        flash.addColorStop(0, `rgba(255,235,185,${opacity})`)
        flash.addColorStop(.2, `rgba(255,145,45,${opacity * .6})`)
        flash.addColorStop(1, 'rgba(255,100,20,0)')

        ctx.fillStyle = flash
        ctx.fillRect(0, 0, width, height)
      }

      if (progress < 1 || particles.length > 0) {
        animationFrame = requestAnimationFrame(animate)
      }
    }

    animationFrame = requestAnimationFrame(animate)

    return () => {
      cancelAnimationFrame(animationFrame)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <div className="meteor-intro">
      <div className="meteor-background" />
      <canvas ref={canvasRef} className="meteor-canvas" />
    </div>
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
      <MeteorEffect />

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
