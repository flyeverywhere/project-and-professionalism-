import React, { useState } from 'react'
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Fingerprint,
  Flower2,
  Gem,
  Heart,
  Instagram,
  Layers3,
  Menu,
  MoveUpRight,
  Palette,
  ScanLine,
  ShieldCheck,
  Sparkles,
  WandSparkles,
  X,
} from 'lucide-react'

const designs = [
  {
    name: 'French Nails',
    category: 'THE MODERN CLASSIC',
    image:
      'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=900&q=85',
    color: 'French',
  },
  {
    name: 'Nude Nails',
    category: 'SOFT & TIMELESS',
    image:
      'https://images.unsplash.com/photo-1610992015732-2449b76344bc?auto=format&fit=crop&w=900&q=85',
    color: 'Nude',
  },
  {
    name: 'Pink Nails',
    category: 'A LITTLE ROMANCE',
    image:
      'https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&w=900&q=85',
    color: 'Pink',
  },
  {
    name: 'Glitter Nails',
    category: 'MADE TO CATCH LIGHT',
    image:
      'https://images.unsplash.com/photo-1604902396830-aca29e19b067?auto=format&fit=crop&w=900&q=85',
    color: 'Glitter',
  },
  {
    name: 'Floral Nail Art',
    category: 'ARTFUL DETAILS',
    image:
      'https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&w=900&q=85',
    color: 'Floral',
  },
  {
    name: 'Minimalist Nails',
    category: 'THE QUIET STATEMENT',
    image:
      'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=900&q=85',
    color: 'Minimal',
  },
]

const steps = [
  {
    number: '01',
    title: 'Upload Your Hand',
    description: 'Upload a clear photo of your hand.',
    icon: Fingerprint,
  },
  {
    number: '02',
    title: 'AI Hand & Nail Analysis',
    description: 'Our AI analyzes your nails and hand features.',
    icon: ScanLine,
  },
  {
    number: '03',
    title: 'Get Personalized Recommendations',
    description: 'Discover nail shapes, lengths, colors, and designs suited to your preferences.',
    icon: Sparkles,
  },
  {
    number: '04',
    title: 'Virtual Nail Try-On',
    description: 'See how your selected nail design looks on your own hand.',
    icon: WandSparkles,
  },
]

const features = [
  {
    title: 'AI Nail Shape Recommendation',
    text: 'Discover nail shapes designed around your hand and personal style.',
    icon: ScanLine,
  },
  {
    title: 'Personalized Nail Length Recommendation',
    text: 'Explore lengths that suit your day-to-day and the look you love.',
    icon: Layers3,
  },
  {
    title: 'Nail Color Recommendation',
    text: 'Find shades that feel at home with your preferences and palette.',
    icon: Palette,
  },
  {
    title: 'Nail Art & Design Recommendation',
    text: 'From delicate florals to a clean French tip, meet your next favorite.',
    icon: Flower2,
  },
  {
    title: 'Virtual Nail Try-On',
    text: 'Picture a design on your own hand before making the salon call.',
    icon: WandSparkles,
  },
  {
    title: 'Before & After Comparison',
    text: 'Compare your starting point with the style you are considering.',
    icon: MoveUpRight,
  },
]

const reasons = [
  'Ideas shaped around your preferences',
  'A simple, welcoming experience',
  'Preview a look before committing',
  'Less time second-guessing at the salon',
  'Inspiration for every version of you',
]

function Logo({ light = false }) {
  return (
    <a className={`brand ${light ? 'brand-light' : ''}`} href="#home" aria-label="Nail AI home">
      <span className="brand-mark" aria-hidden="true">
        <Sparkles size={17} strokeWidth={1.5} />
      </span>
      <span className="brand-name">
        nail<span>ai</span>
      </span>
    </a>
  )
}

function SectionHeading({ eyebrow, title, description, centered = false }) {
  return (
    <div className={`section-heading ${centered ? 'text-center' : ''}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  )
}

function AccountDialog({ type, onClose }) {
  if (!type) return null

  return (
    <div
      className="dialog-backdrop"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <section
        aria-labelledby="dialog-title"
        aria-modal="true"
        className="account-dialog"
        role="dialog"
      >
        <button aria-label="Close dialog" className="dialog-close" onClick={onClose}>
          <X size={18} />
        </button>
        <span className="dialog-icon">
          <Sparkles size={21} />
        </span>
        <span className="eyebrow">A LITTLE MORE POLISH</span>
        <h2 id="dialog-title">{type === 'login' ? 'Welcome back, soon.' : 'Your account, soon.'}</h2>
        <p>
          {type === 'login' ? 'Sign-in' : 'Account creation'} will be available when Nail AI
          authentication is connected. For now, explore the design inspiration.
        </p>
        <a className="button button-dark dialog-action" href="#designs" onClick={onClose}>
          Explore the collection <ArrowRight size={16} />
        </a>
      </section>
    </div>
  )
}

function Header({ onAccount }) {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="site-header">
      <div className="nav-shell">
        <Logo />
        <nav className={`main-nav ${menuOpen ? 'main-nav-open' : ''}`} aria-label="Main navigation">
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#how-it-works" onClick={closeMenu}>How it works</a>
          <a href="#designs" onClick={closeMenu}>Nail designs</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
          <div className="mobile-nav-actions">
            <button className="nav-login" onClick={() => { closeMenu(); onAccount('login') }}>Log in</button>
            <button className="button button-dark nav-signup" onClick={() => { closeMenu(); onAccount('signup') }}>Sign up <ArrowUpRight size={15} /></button>
          </div>
        </nav>
        <div className="desktop-nav-actions">
          <button className="nav-login" onClick={() => onAccount('login')}>Log in</button>
          <button className="button button-dark nav-signup" onClick={() => onAccount('signup')}>Sign up <ArrowUpRight size={15} /></button>
        </div>
        <button
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-copy">
        <div className="hero-kicker">
          <span className="kicker-sparkle"><Sparkles size={13} /></span>
          AI-POWERED PERSONALIZED BEAUTY EXPERIENCE
        </div>
        <h1>
          Discover
          <br />
          <em>your perfect</em>
          <br />
          nails with AI.
        </h1>
        <p className="hero-description">
          Your hands, your style, your perfect nails. Let AI recommend personalized nail shapes,
          lengths, colors, and designs that complement your unique beauty.
        </p>
        <div className="hero-actions">
          <a className="button button-dark" href="#try-on">
            Try virtual nails <ArrowUpRight size={17} />
          </a>
          <a className="text-link" href="#designs">
            Explore designs <ArrowRight size={16} />
          </a>
        </div>
        <div className="hero-footnote">
          <span className="avatar-stack" aria-hidden="true">
            <span>✳</span><span>n</span><span>✿</span>
          </span>
          <span>Made for your next <strong>“that’s so me”</strong> moment.</span>
        </div>
      </div>
      <div className="hero-visual">
        <div className="hero-image-frame">
          <img
            alt="A close-up manicure in a soft, elegant nude-pink shade"
            className="hero-image"
            fetchPriority="high"
            src="https://images.unsplash.com/photo-1610992015732-2449b76344bc?auto=format&fit=crop&w=1200&q=90"
          />
          <div className="image-wash" />
          <div className="image-caption">
            <span className="caption-dot" />
            A little more you
          </div>
        </div>
        <div className="floating-note">
          <span className="floating-note-icon"><Heart size={16} /></span>
          <div><strong>Your style,</strong><span> beautifully considered</span></div>
        </div>
        <div className="hero-side-note">BEAUTY, WITH A PERSONAL TOUCH <span>— 01 / 04</span></div>
        <div className="hero-orbit" aria-hidden="true"><Sparkles size={20} /></div>
      </div>
      <a className="scroll-cue" href="#about"><ArrowDown size={14} /> SCROLL TO EXPLORE</a>
    </section>
  )
}

function About() {
  return (
    <section className="about-section section-pad" id="about">
      <div className="about-image-wrap">
        <img
          alt="Beautifully finished nails with a natural, understated manicure"
          loading="lazy"
          src="https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&w=1000&q=85"
        />
        <div className="about-image-label"><Sparkles size={14} /> BEAUTY, MEET POSSIBILITY</div>
      </div>
      <div className="about-copy">
        <span className="eyebrow">A NEW KIND OF NAIL APPOINTMENT</span>
        <h2>Beauty Meets<br /><em>Artificial</em> Intelligence</h2>
        <p>
          Our AI-powered nail recommendation system is designed to analyze your hand image and
          suggest nail shapes, lengths, colors, and designs that suit your preferences and
          appearance. Once connected to the project backend, you will be able to experience your
          selected nail designs virtually before trying them in real life.
        </p>
        <a className="text-link" href="#how-it-works">A closer look at the experience <ArrowRight size={16} /></a>
        <div className="about-note"><span>01</span><span>PERSONAL BY DESIGN. ALWAYS YOU.</span></div>
      </div>
    </section>
  )
}

function HowItWorks() {
  return (
    <section className="process-section section-pad" id="how-it-works">
      <div className="process-top">
        <SectionHeading
          eyebrow="THE NAIL AI EXPERIENCE"
          title={<>From “what if?”<br /><em>to your next set.</em></>}
          description="A thoughtful four-step journey from hand photo to a look that feels like yours."
        />
        <span className="process-index">THE PROCESS <span>01—04</span></span>
      </div>
      <div className="steps-grid">
        {steps.map(({ number, title, description, icon: Icon }) => (
          <article className="step-card" key={number}>
            <div className="step-topline"><span>{number}</span><Icon size={20} strokeWidth={1.5} /></div>
            <h3>{title}</h3>
            <p>{description}</p>
            <span className="step-line" />
          </article>
        ))}
      </div>
      <p className="availability-note"><span /> This is a product preview. AI analysis and virtual try-on are not connected yet.</p>
    </section>
  )
}

function Features() {
  return (
    <section className="features-section section-pad" id="features">
      <div className="features-intro">
        <span className="eyebrow">THOUGHTFUL DOWN TO THE TIPS</span>
        <h2>Every detail,<br /><em>a little more personal.</em></h2>
        <p>Because the best set isn’t just pretty. It feels like it belongs to you.</p>
        <a className="text-link" href="#try-on">Discover the vision <ArrowRight size={16} /></a>
      </div>
      <div className="features-grid">
        {features.map(({ title, text, icon: Icon }, index) => (
          <article className="feature-card" key={title}>
            <div className="feature-card-top"><span>0{index + 1}</span><Icon size={20} strokeWidth={1.5} /></div>
            <h3>{title}</h3>
            <p>{text}</p>
            <span className="feature-hover-icon"><ArrowUpRight size={17} /></span>
          </article>
        ))}
      </div>
    </section>
  )
}

function DesignGallery() {
  const [activeFilter, setActiveFilter] = useState('All designs')
  const filteredDesigns = activeFilter === 'All designs'
    ? designs
    : designs.filter((design) => design.color === activeFilter)
  const filters = ['All designs', 'French', 'Nude', 'Pink', 'Glitter', 'Floral', 'Minimal']

  return (
    <section className="designs-section section-pad" id="designs">
      <div className="designs-heading-row">
        <SectionHeading
          eyebrow="A LITTLE INSPIRATION"
          title={<>The moodboard<br /><em>starts here.</em></>}
          description="Six lovely places to start. Your own signature look is still waiting to be found."
        />
        <a className="text-link desktop-gallery-link" href="#try-on">Find your personal fit <ArrowUpRight size={16} /></a>
      </div>
      <div aria-label="Filter nail designs" className="design-filters">
        {filters.map((filter) => (
          <button
            aria-pressed={activeFilter === filter}
            className={`filter-pill ${activeFilter === filter ? 'filter-active' : ''}`}
            key={filter}
            onClick={() => setActiveFilter(filter)}
          >
            {filter}
          </button>
        ))}
      </div>
      <div className="design-grid">
        {filteredDesigns.map((design, index) => (
          <article className="design-card" key={design.name}>
            <a className="design-image-link" href="#try-on" aria-label={`Learn about ${design.name}`}>
              <img alt={`${design.color} manicure inspiration`} loading="lazy" src={design.image} />
              <span className="design-number">0{index + 1}</span>
              <span className="design-arrow"><ArrowUpRight size={17} /></span>
            </a>
            <div className="design-card-copy">
              <div><span className="design-category">{design.category}</span><h3>{design.name}</h3></div>
              <a aria-label={`Explore ${design.name}`} href="#try-on">Explore <ArrowRight size={14} /></a>
            </div>
          </article>
        ))}
      </div>
      <div className="gallery-bottom">
        <span>01 — 06 <span className="gallery-rule" /> A FEW OF OUR FAVORITES</span>
        <a className="text-link" href="#try-on">Your style is next <ArrowRight size={15} /></a>
      </div>
    </section>
  )
}

function WhyChooseUs() {
  return (
    <section className="why-section section-pad">
      <div className="why-image">
        <img
          alt="A polished manicure detail in warm natural light"
          loading="lazy"
          src="https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=1000&q=85"
        />
        <span className="why-image-caption">BEAUTY IN YOUR OWN HANDS</span>
      </div>
      <div className="why-copy">
        <span className="eyebrow">WHY NAIL AI</span>
        <h2>Less guessing.<br /><em>More “that’s so me.”</em></h2>
        <p className="why-lede">A little more confidence in every color, curve, and choice.</p>
        <ul className="reason-list">
          {reasons.map((reason) => (
            <li key={reason}><span><Check size={13} /></span>{reason}</li>
          ))}
        </ul>
        <div className="privacy-note"><ShieldCheck size={17} /><span>Privacy matters. Photo upload will be available once a secure backend is in place.</span></div>
      </div>
    </section>
  )
}

function TryOnCta() {
  return (
    <section className="try-section section-pad" id="try-on">
      <div className="try-orb try-orb-one" aria-hidden="true" />
      <div className="try-orb try-orb-two" aria-hidden="true" />
      <div className="try-content">
        <span className="eyebrow">YOUR NEXT SET STARTS WITH YOU</span>
        <h2>Your Perfect Nail Style<br /><em>Is Just One Click Away</em></h2>
        <p>Upload your hand photo and discover your personalized nail style today—once the Nail AI backend is connected.</p>
        <a className="button button-light" href="#contact">Get Started <ArrowUpRight size={16} /></a>
        <div className="try-status"><span /> Personal recommendations & virtual try-on are coming soon</div>
      </div>
      <div className="try-side-mark"><Gem size={20} /><span>NAIL AI<br />BEAUTY, REIMAGINED</span></div>
    </section>
  )
}

function Footer({ onAccount }) {
  return (
    <footer className="site-footer" id="contact">
      <div className="footer-main">
        <div className="footer-about">
          <Logo light />
          <p>Personalized nail inspiration, powered by a little beauty-tech magic. Made to help you find a look that feels like you.</p>
          <div className="social-links">
            <a aria-label="Instagram (coming soon)" href="mailto:hello@nailai.example?subject=Instagram"><Instagram size={17} /></a>
            <a aria-label="Pinterest (coming soon)" href="mailto:hello@nailai.example?subject=Pinterest"><span className="pinterest-mark">p</span></a>
          </div>
        </div>
        <div className="footer-links">
          <span className="footer-label">EXPLORE</span>
          <a href="#about">About Nail AI</a>
          <a href="#how-it-works">How it works</a>
          <a href="#designs">Nail designs</a>
          <a href="#features">Features</a>
        </div>
        <div className="footer-links">
          <span className="footer-label">SAY HELLO</span>
          <a href="mailto:hello@nailai.example">hello@nailai.example</a>
          <span className="footer-muted">For questions, ideas, and<br />all things nail inspiration.</span>
        </div>
        <div className="footer-signoff">
          <span className="footer-label">A NOTE FROM US</span>
          <p>Good nails.<br /><em>Great energy.</em></p>
          <button className="footer-login" onClick={() => onAccount('signup')}>Be first to know <ArrowUpRight size={15} /></button>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Nail AI. Made with care.</span>
        <span>A BEAUTY-TECH PROJECT <span className="footer-heart">✳</span></span>
        <a href="#home">BACK TO TOP <ChevronDown size={13} className="back-to-top-icon" /></a>
      </div>
    </footer>
  )
}

export default function App() {
  const [accountDialog, setAccountDialog] = useState(null)

  return (
    <>
      <Header onAccount={setAccountDialog} />
      <main>
        <Hero />
        <About />
        <HowItWorks />
        <Features />
        <DesignGallery />
        <WhyChooseUs />
        <TryOnCta />
      </main>
      <Footer onAccount={setAccountDialog} />
      <AccountDialog type={accountDialog} onClose={() => setAccountDialog(null)} />
    </>
  )
}
