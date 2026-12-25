
import { useEffect, useState, useRef } from 'react'
import Meteor3D from './Meteor3D'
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
  const images = [
    {
      src: '/images/trabajadores.jpeg',
      alt: 'Equipo de trabajo de DISLOP',
      label: 'DISLOP · NUESTRO EQUIPO',
    },
    {
      src: '/images/trabajadores2.jpeg',
      alt: 'Personal de DISLOP trabajando',
      label: 'DISLOP · NUESTRO COMPROMISO',
    },
    {
      src: '/images/trabajadores3.jpeg',
      alt: 'Equipo DISLOP',
      label: 'DISLOP · NUESTRA HISTORIA',
    },
    {
      src: '/images/trabajadores4.jpeg',
      alt: 'Equipo suicida',
      label: 'RONAL, CHICHICO, DON JUAN',
    },
    {
      src: '/images/trabajadores5.jpeg',
      alt: 'EPA',
      label: 'EPA',
    },
  ]

  const [current, setCurrent] = useState(0)

  const next = () => {
    setCurrent((prev) => (prev + 1) % images.length)
  }

  const previous = () => {
    setCurrent((prev) =>
      (prev - 1 + images.length) % images.length
    )
  }

  useEffect(() => {
    const interval = setInterval(next, 4000)

    return () => clearInterval(interval)
  }, [])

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

        <Reveal className="intro-image-wrapper">
          <div className="intro-carousel">

            {images.map((image, index) => (
              <div
                key={image.src}
                className={`intro-slide ${
                  current === index ? 'active' : ''
                }`}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  loading="lazy"
                />

                <div className="intro-image-overlay" />

                <span className="intro-image-label">
                  {image.label}
                </span>
              </div>
            ))}

            <button
              className="carousel-arrow carousel-prev"
              onClick={previous}
              aria-label="Imagen anterior"
            >
              ‹
            </button>

            <button
              className="carousel-arrow carousel-next"
              onClick={next}
              aria-label="Imagen siguiente"
            >
              ›
            </button>

            <div className="carousel-dots">
              {images.map((image, index) => (
                <button
                  key={image.src}
                  className={current === index ? 'active' : ''}
                  onClick={() => setCurrent(index)}
                  aria-label={`Ver imagen ${index + 1}`}
                />
              ))}
            </div>

            <div className="carousel-counter">
              0{current + 1} / 0{images.length}
            </div>

          </div>

          <div className="intro-image-number">01</div>
        </Reveal>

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

      <div className="intro-bottom">
        <span>DISLOP</span>
        <span>EL VALOR DE NUESTRO EQUIPO</span>
        <span>ORO DORADO © 2026</span>
      </div>
    </section>
  )
}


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

    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) return

    let animationFrame
    let startTime = null
    let particles = []

    let width = window.innerWidth
    let height = window.innerHeight

    const duration = 2800

    const random = (min, max) =>
      Math.random() * (max - min) + min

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

    // DIBUJAR METEORITO
    
    const drawMeteor = (x, y, progress) => {
      ctx.save()

      ctx.translate(x, y)

      // Dirección diagonal
      ctx.rotate(Math.PI * 0.75)

      // AUMENTAR TAMAÑO GENERAL
      ctx.scale(1.8, 1.8)

      // RESPLANDOR EXTERIOR
      const atmosphere = ctx.createRadialGradient(
        0, 0, 5,
        0, 0, 180
      )

      atmosphere.addColorStop(0, 'rgba(255,245,190,.65)')
      atmosphere.addColorStop(.2, 'rgba(255,150,35,.28)')
      atmosphere.addColorStop(.5, 'rgba(255,75,10,.10)')
      atmosphere.addColorStop(1, 'transparent')

      ctx.fillStyle = atmosphere
      ctx.beginPath()
      ctx.arc(0, 0, 180, 0, Math.PI * 2)
      ctx.fill()

      // ESTELA PRINCIPAL
      const tail = ctx.createLinearGradient(
        0, 0, -550, 0
      )

      tail.addColorStop(0, 'rgba(255,255,245,1)')
      tail.addColorStop(.08, 'rgba(255,226,155,.95)')
      tail.addColorStop(.25, 'rgba(255,151,45,.85)')
      tail.addColorStop(.55, 'rgba(255,75,15,.38)')
      tail.addColorStop(1, 'rgba(255,40,0,0)')

      ctx.shadowColor = '#ff761b'
      ctx.shadowBlur = 45

      ctx.fillStyle = tail
      ctx.beginPath()
      ctx.moveTo(-5, -9)
      ctx.quadraticCurveTo(-190, -65, -550, 0)
      ctx.quadraticCurveTo(-190, 65, -5, 9)
      ctx.closePath()
      ctx.fill()

      // ESTELA CENTRAL INCANDESCENTE
      const innerFire = ctx.createLinearGradient(
        0, 0, -370, 0
      )

      innerFire.addColorStop(0, '#ffffff')
      innerFire.addColorStop(.12, '#fff0b2')
      innerFire.addColorStop(.35, '#ffad35')
      innerFire.addColorStop(.7, 'rgba(255,75,10,.4)')
      innerFire.addColorStop(1, 'transparent')

      ctx.shadowBlur = 25
      ctx.fillStyle = innerFire

      ctx.beginPath()
      ctx.moveTo(-8, -4)
      ctx.quadraticCurveTo(-160, -22, -370, 0)
      ctx.quadraticCurveTo(-160, 22, -8, 4)
      ctx.closePath()
      ctx.fill()

      ctx.shadowBlur = 0

      // NÚCLEO ROCOSO
      const rock = ctx.createRadialGradient(
        -12, -17, 2,
        4, 4, 48
      )

      rock.addColorStop(0, '#fff8d6')
      rock.addColorStop(.12, '#ffd17a')
      rock.addColorStop(.3, '#d77b35')
      rock.addColorStop(.55, '#78402a')
      rock.addColorStop(.8, '#392019')
      rock.addColorStop(1, '#120b09')

      ctx.shadowColor = '#ff8c32'
      ctx.shadowBlur = 45

      ctx.fillStyle = rock

      // Forma irregular de roca
      ctx.beginPath()
      ctx.moveTo(37, -8)
      ctx.lineTo(31, -25)
      ctx.lineTo(15, -39)
      ctx.lineTo(-5, -42)
      ctx.lineTo(-25, -29)
      ctx.lineTo(-39, -13)
      ctx.lineTo(-43, 8)
      ctx.lineTo(-29, 31)
      ctx.lineTo(-8, 41)
      ctx.lineTo(15, 33)
      ctx.lineTo(34, 19)
      ctx.closePath()
      ctx.fill()

      ctx.shadowBlur = 0

      // CRÁTERES
      ctx.fillStyle = 'rgba(28,12,8,.65)'

      ctx.beginPath()
      ctx.arc(12, 8, 9, 0, Math.PI * 2)
      ctx.fill()

      ctx.beginPath()
      ctx.arc(-19, -13, 6, 0, Math.PI * 2)
      ctx.fill()

      ctx.beginPath()
      ctx.arc(2, -27, 4, 0, Math.PI * 2)
      ctx.fill()

      // ZONAS INCANDESCENTES
      ctx.shadowColor = '#ff9c30'
      ctx.shadowBlur = 20

      ctx.fillStyle = '#ffb347'
      ctx.beginPath()
      ctx.ellipse(-17, 14, 9, 4, -.6, 0, Math.PI * 2)
      ctx.fill()

      ctx.fillStyle = '#ffe4a0'
      ctx.beginPath()
      ctx.ellipse(-8, -29, 7, 3, -.4, 0, Math.PI * 2)
      ctx.fill()

      ctx.shadowBlur = 0

      // BORDES INCANDESCENTES
      ctx.strokeStyle = 'rgba(255,175,75,.7)'
      ctx.lineWidth = 2

      ctx.beginPath()
      ctx.moveTo(-35, -10)
      ctx.lineTo(-25, -27)
      ctx.lineTo(-5, -38)
      ctx.stroke()

      ctx.restore()
    }

    // CREAR CHISPAS
    const createParticles = (x, y) => {
      for (let i = 0; i < 5; i++) {
        particles.push({
          x: x + random(-20, 20),
          y: y + random(-20, 20),
          vx: random(-9, 3),
          vy: random(-4, 9),
          size: random(1.5, 5),
          life: 1,
          decay: random(.015, .035),
          color: Math.random() > .5
            ? '#ffb347'
            : '#ff6326',
        })
      }
    }

    // DIBUJAR CHISPAS
    const drawParticles = () => {
      particles.forEach((p) => {
        p.x += p.vx
        p.y += p.vy
        p.life -= p.decay

        ctx.globalAlpha = Math.max(0, p.life)
        ctx.fillStyle = p.color
        ctx.shadowColor = p.color
        ctx.shadowBlur = 15

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fill()
      })

      ctx.globalAlpha = 1
      ctx.shadowBlur = 0

      particles = particles.filter(p => p.life > 0)
    }

    // ANIMACIÓN PRINCIPAL
    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp

      const elapsed = timestamp - startTime
      const progress = Math.min(elapsed / duration, 1)

      ctx.clearRect(0, 0, width, height)

      // Movimiento diagonal
      const eased = progress * progress * (3 - 2 * progress)

      const meteorX = width * 1.12 - width * 1.24 * eased
      const meteorY = -height * .12 + height * 1.24 * eased

      if (progress < .97) {
        drawMeteor(meteorX, meteorY)
        createParticles(meteorX, meteorY)
      }

      drawParticles()

      // DESTELLO FINAL
      if (progress > .88) {
        const flashProgress = (progress - .88) / .12
        const opacity = Math.sin(flashProgress * Math.PI) * .45

        const flash = ctx.createRadialGradient(
          meteorX, meteorY, 0,
          meteorX, meteorY, 350
        )

        flash.addColorStop(
          0,
          `rgba(255,240,190,${opacity})`
        )

        flash.addColorStop(
          .3,
          `rgba(255,130,35,${opacity * .6})`
        )

        flash.addColorStop(1, 'rgba(255,70,10,0)')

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
      <canvas
        ref={canvasRef}
        className="meteor-canvas"
      />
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
      <Meteor3D />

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
