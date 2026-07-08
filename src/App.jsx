import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import {
  profile,
  stats,
  techMarquee,
  skills,
  experience,
  projects,
  projectFilters,
  education,
  certifications,
  certFolder,
  codingProfiles,
  languages,
} from './data'

/* ---------- small helpers ---------- */

const ease = [0.22, 1, 0.36, 1]

// Reveal-on-scroll wrapper
function Reveal({ children, delay = 0, y = 28, className = '' }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, ease, delay }}
    >
      {children}
    </motion.div>
  )
}

// Section heading block
function Heading({ eyebrow, title, lead }) {
  return (
    <Reveal>
      <span className="eyebrow">{eyebrow}</span>
      <h2 className="section-title" dangerouslySetInnerHTML={{ __html: title }} />
      {lead && <p className="section-lead">{lead}</p>}
    </Reveal>
  )
}

/* ---------- custom cursor ---------- */
function Cursor() {
  const dot = useRef(null)
  const ring = useRef(null)
  useEffect(() => {
    let rx = 0, ry = 0, mx = 0, my = 0
    const move = (e) => {
      mx = e.clientX
      my = e.clientY
      if (dot.current) {
        dot.current.style.transform = `translate(${mx - 4}px, ${my - 4}px)`
      }
    }
    const grow = (e) => {
      const t = e.target
      const interactive = t.closest('a, button, .skill-card, .project-card, .info-item')
      if (ring.current) {
        ring.current.style.width = interactive ? '54px' : '38px'
        ring.current.style.height = interactive ? '54px' : '38px'
      }
    }
    const loop = () => {
      rx += (mx - rx) * 0.18
      ry += (my - ry) * 0.18
      if (ring.current) {
        const w = ring.current.offsetWidth / 2
        ring.current.style.transform = `translate(${rx - w}px, ${ry - w}px)`
      }
      requestAnimationFrame(loop)
    }
    window.addEventListener('mousemove', move)
    window.addEventListener('mouseover', grow)
    const raf = requestAnimationFrame(loop)
    return () => {
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mouseover', grow)
      cancelAnimationFrame(raf)
    }
  }, [])
  return (
    <>
      <div className="cursor-dot" ref={dot} />
      <div className="cursor-ring" ref={ring} />
    </>
  )
}

/* ---------- typewriter for hero roles ---------- */
function Typewriter({ words }) {
  const [i, setI] = useState(0)
  const [text, setText] = useState('')
  const [del, setDel] = useState(false)
  useEffect(() => {
    const current = words[i % words.length]
    let t
    if (!del && text === current) {
      t = setTimeout(() => setDel(true), 1500)
    } else if (del && text === '') {
      setDel(false)
      setI((p) => p + 1)
    } else {
      t = setTimeout(() => {
        setText(
          del
            ? current.slice(0, text.length - 1)
            : current.slice(0, text.length + 1)
        )
      }, del ? 45 : 90)
    }
    return () => clearTimeout(t)
  }, [text, del, i, words])
  return (
    <span className="role-line">
      <span className="gradient-text">{text}</span>
      <span className="type-cursor" />
    </span>
  )
}

/* ---------- nav ---------- */
function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  const items = [
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Work', href: '#experience' },
    { label: 'Projects', href: '#projects' },
    { label: 'Certs', href: '#certifications' },
    { label: 'Education', href: '#education' },
  ]
  return (
    <motion.nav
      className={`nav ${scrolled ? 'scrolled' : ''}`}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease }}
    >
      <a className="nav-logo" href="#top">
        <span className="dot" />
        Uma Mule
      </a>
      <div className={`nav-links ${open ? 'open' : ''}`}>
        {items.map((it) => (
          <a key={it.label} href={it.href} onClick={() => setOpen(false)}>
            {it.label}
          </a>
        ))}
        <a className="nav-cta" href="#contact" onClick={() => setOpen(false)}>
          Let's talk
        </a>
      </div>
      <button className="nav-burger" onClick={() => setOpen((o) => !o)} aria-label="Menu">
        {open ? '✕' : '☰'}
      </button>
    </motion.nav>
  )
}

/* ---------- hero ---------- */
function Hero() {
  const [imgOk, setImgOk] = useState(true)
  const initials = profile.firstName[0] + profile.lastName[0]
  return (
    <section className="hero" id="top">
      <div className="container hero-grid">
        <div>
          <motion.span
            className="hero-badge"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, ease }}
          >
            <span className="pulse" /> Available for opportunities
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8, ease }}
          >
            Hi, I'm <span className="gradient-text">{profile.firstName}</span>
            <br />
            {profile.lastName}.
          </motion.h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <Typewriter words={profile.roles} />
          </motion.div>

          <motion.p
            className="lead"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, ease }}
          >
            {profile.tagline}
          </motion.p>

          <motion.div
            className="hero-actions"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, ease }}
          >
            <a className="btn btn-primary" href="#projects">
              View my work →
            </a>
            <a className="btn btn-ghost" href={`mailto:${profile.email}`}>
              ✉ Get in touch
            </a>
          </motion.div>

          <motion.div
            className="hero-socials"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, ease }}
          >
            <a href={profile.links.github} target="_blank" rel="noreferrer" title="GitHub">
              <Icon name="github" />
            </a>
            <a href={profile.links.linkedin} target="_blank" rel="noreferrer" title="LinkedIn">
              <Icon name="linkedin" />
            </a>
            <a href={`mailto:${profile.email}`} title="Email">
              <Icon name="mail" />
            </a>
            <a href={`tel:${profile.phone}`} title="Phone">
              <Icon name="phone" />
            </a>
          </motion.div>
        </div>

        <motion.div
          className="hero-photo-wrap"
          initial={{ opacity: 0, scale: 0.9, rotate: -3 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ delay: 0.4, duration: 0.9, ease }}
        >
          <motion.div
            className="photo-ring"
            animate={{ y: [0, -14, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <div className="photo-inner">
              {imgOk ? (
                <img
                  src={profile.photo}
                  alt={profile.name}
                  onError={() => setImgOk(false)}
                />
              ) : (
                <div className="photo-fallback">
                  <span className="grad">{initials}</span>
                  <small>Add your photo at public/profile.jpg</small>
                </div>
              )}
            </div>
          </motion.div>

          <motion.div
            className="floating-chip chip-1"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          >
            <span className="emoji">⚛️</span> React
          </motion.div>
          <motion.div
            className="floating-chip chip-2"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <span className="emoji">🟢</span> Node.js
          </motion.div>
          <motion.div
            className="floating-chip chip-3"
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
          >
            <span className="emoji">🐘</span> PostgreSQL
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        className="scroll-hint"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
      >
        <div className="mouse" />
        Scroll
      </motion.div>
    </section>
  )
}

/* ---------- stats ---------- */
function Stats() {
  return (
    <section style={{ paddingTop: 0 }}>
      <div className="container">
        <div className="stats-row">
          {stats.map((s, idx) => (
            <Reveal key={s.label} delay={idx * 0.08} className="stat-card">
              <div className="num">{s.value}</div>
              <div className="lbl">{s.label}</div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------- tech marquee ---------- */
function TechMarquee() {
  const row = [...techMarquee, ...techMarquee]
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {row.map((t, i) => (
          <span className="marquee-item" key={i}>
            {t}
            <span className="marquee-dot">✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}

/* ---------- about ---------- */
function About() {
  return (
    <section id="about">
      <div className="container">
        <Heading
          eyebrow="About me"
          title='Turning ideas into <span class="gradient-text">working products</span>'
        />
        <div className="about-grid">
          <Reveal className="about-text">
            <p>{profile.summary}</p>
            <p>
              I enjoy the full journey of a feature — from designing a clean{' '}
              <strong>REST API</strong> and modeling the database, to polishing the{' '}
              <strong>React</strong> interface that users actually touch. Currently
              interning as a <strong>MERN Stack Developer</strong>, shipping in Agile sprints.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="info-list">
              <div className="info-item">
                <span className="ic">📍</span>
                <div>
                  <div className="k">Location</div>
                  <div className="v">{profile.location}</div>
                </div>
              </div>
              <div className="info-item">
                <span className="ic">✉️</span>
                <div>
                  <div className="k">Email</div>
                  <div className="v">{profile.email}</div>
                </div>
              </div>
              <div className="info-item">
                <span className="ic">📞</span>
                <div>
                  <div className="k">Phone</div>
                  <div className="v">{profile.phone}</div>
                </div>
              </div>
              <div className="info-item">
                <span className="ic">🌐</span>
                <div>
                  <div className="k">Languages</div>
                  <div className="v">English · Marathi · Hindi</div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* ---------- skills ---------- */
function Skills() {
  return (
    <section id="skills">
      <div className="container">
        <Heading
          eyebrow="Tech stack"
          title='Tools I <span class="gradient-text">build with</span>'
          lead="A full-stack toolkit spanning frontend, backend, databases, and cloud."
        />
        <div className="skills-grid">
          {skills.map((s, idx) => (
            <Reveal key={s.category} delay={idx * 0.07}>
              <motion.div className="skill-card" whileHover={{ scale: 1.02 }}>
                <div className="ic">{s.icon}</div>
                <h3>{s.category}</h3>
                <div className="skill-tags">
                  {s.items.map((it) => (
                    <span key={it}>{it}</span>
                  ))}
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------- experience ---------- */
function Experience() {
  return (
    <section id="experience">
      <div className="container">
        <Heading
          eyebrow="Career"
          title='Where I have <span class="gradient-text">worked</span>'
        />
        <div className="timeline">
          {experience.map((e, idx) => (
            <Reveal key={e.company} delay={idx * 0.1} className="tl-item">
              <div className="tl-card">
                <div className="tl-head">
                  <h3>{e.role}</h3>
                </div>
                <div className="tl-meta">
                  <span className="tl-company">{e.company}</span>
                  <span>· {e.period}</span>
                  <span className="mode">{e.mode}</span>
                </div>
                <ul>
                  {e.points.map((p, i) => (
                    <li key={i}>{p}</li>
                  ))}
                </ul>
                {e.certificate && (
                  <div className="pj-links">
                    <a
                      href={e.certificate}
                      target="_blank"
                      rel="noreferrer"
                      className="pj-link"
                    >
                      <Icon name="external" /> View Certificate
                    </a>
                  </div>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------- 3D tilt project card ---------- */
function ProjectCard({ p, index = 0 }) {
  const ref = useRef(null)
  const onMove = (e) => {
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width - 0.5
    const py = (e.clientY - r.top) / r.height - 0.5
    el.style.transform = `perspective(900px) rotateY(${px * 8}deg) rotateX(${-py * 8}deg) translateY(-6px)`
  }
  const onLeave = () => {
    if (ref.current) ref.current.style.transform = ''
  }
  return (
    <motion.div
      ref={ref}
      className="project-card tilt"
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      initial={{ opacity: 0, y: 24, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.5, ease, delay: index * 0.08 }}
      style={{ '--accent-card': p.accent }}
    >
      <div className="project-top">
        <span className="pj-icon">{p.icon}</span>
        <span className="pj-type">{p.type}</span>
      </div>
      <div className="project-body">
        <h3>{p.title}</h3>
        <div className="pj-period">{p.period}</div>
        <p>{p.description}</p>
        <ul>
          {p.points.map((pt, i) => (
            <li key={i}>{pt}</li>
          ))}
        </ul>
        <div className="pj-stack">
          {p.stack.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
        <div className="pj-links">
          {p.github && (
            <a href={p.github} target="_blank" rel="noreferrer" className="pj-link">
              <Icon name="github" /> Code
            </a>
          )}
          
        </div>
      </div>
    </motion.div>
  )
}

/* ---------- projects ---------- */
function Projects() {
  const [filter, setFilter] = useState('All')
  const shown = projects.filter((p) => filter === 'All' || p.type === filter)
  return (
    <section id="projects">
      <div className="container">
        <Heading
          eyebrow="Featured work"
          title='Things I have <span class="gradient-text">built</span>'
          lead="A selection of projects from my GitHub — full-stack apps, frontend clones, mobile and ML."
        />

        <Reveal>
          <div className="filter-tabs">
            {projectFilters.map((f) => (
              <button
                key={f}
                className={`filter-tab ${filter === f ? 'active' : ''}`}
                onClick={() => setFilter(f)}
              >
                {filter === f && (
                  <motion.span layoutId="tab-pill" className="tab-pill" transition={{ type: 'spring', stiffness: 350, damping: 30 }} />
                )}
                <span className="tab-label">{f}</span>
              </button>
            ))}
          </div>
        </Reveal>

        <div className="projects-grid" key={filter}>
          {shown.map((p, i) => (
            <ProjectCard key={p.title} p={p} index={i} />
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="projects-cta">
            <a className="btn btn-ghost" href={profile.links.github} target="_blank" rel="noreferrer">
              <Icon name="github" /> View all repositories on GitHub
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/* ---------- certifications ---------- */
function Certifications() {
  return (
    <section id="certifications">
      <div className="container">
        <Heading
          eyebrow="Achievements"
          title='Certifications &amp; <span class="gradient-text">credentials</span>'
          lead="Verified courses, badges and challenge wins across cloud, web and AI."
        />
        <div className="cert-grid">
          {certifications.map((c, idx) => (
            <Reveal key={c.name} delay={(idx % 4) * 0.06}>
              <a
                className="cert-card"
                href={c.image || certFolder}
                target="_blank"
                rel="noreferrer"
                title={c.image ? `View ${c.name} certificate` : 'View certificates on Google Drive'}
              >
                {c.image ? (
                  <img className="cert-ic cert-ic-img" src={c.image} alt={c.name} />
                ) : (
                  <span className="cert-ic">{c.icon}</span>
                )}
                <div className="cert-meta">
                  <div className="cert-name">{c.name}</div>
                  <div className="cert-issuer">{c.issuer}</div>
                </div>
                <span className="cert-arrow"><Icon name="external" /></span>
              </a>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="projects-cta">
            <a className="btn btn-ghost" href={certFolder} target="_blank" rel="noreferrer">
              📁 View all certificates on Google Drive
            </a>
          </div>
        </Reveal>

        {/* coding profiles */}
        <Reveal>
          <h3 className="subhead">Coding Profiles</h3>
        </Reveal>
        <div className="profiles-grid">
          {codingProfiles.map((p, idx) => (
            <Reveal key={p.name} delay={idx * 0.08}>
              <a className="profile-card" href={p.url} target="_blank" rel="noreferrer">
                <span className="profile-ic">{p.icon}</span>
                <div>
                  <div className="profile-name">
                    {p.name} <span className="profile-handle">@{p.handle}</span>
                  </div>
                  <div className="profile-desc">{p.desc}</div>
                </div>
                <span className="cert-arrow"><Icon name="external" /></span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------- education + certs ---------- */
function Education() {
  return (
    <section id="education">
      <div className="container">
        <Heading
          eyebrow="Background"
          title='Education &amp; <span class="gradient-text">credentials</span>'
        />
        <div className="edu-grid">
          <Reveal>
            <div className="panel">
              <h3>🎓 Education</h3>
              <div className="edu-degree">{education.degree}</div>
              <div className="edu-school">{education.school}</div>
              <div className="edu-badges">
                <span className="edu-badge">{education.period}</span>
                <span className="edu-badge">CGPA {education.cgpa}</span>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="panel">
              <h3>🌍 Languages</h3>
              <ul className="lang-list">
                {languages.map((l) => (
                  <li key={l.name}>
                    <span>{l.name}</span>
                    <span className="lvl">{l.level}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="panel">
              <h3>💡 What I value</h3>
              <ul className="cert-list">
                <li><span className="ic">✓</span> Clean, maintainable code</li>
                <li><span className="ic">✓</span> Agile collaboration &amp; code reviews</li>
                <li><span className="ic">✓</span> Reliable, well-designed APIs</li>
                <li><span className="ic">✓</span> Always learning, always shipping</li>
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* ---------- contact ---------- */
function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="container">
        <Reveal>
          <div className="contact-card">
            <h2>
              Let's build something <span className="gradient-text">together</span>
            </h2>
            <p>
              I'm open to internships, full-stack roles, and freelance work.
              Have an idea or a role in mind? My inbox is always open.
            </p>
            <div className="contact-actions">
              <a className="btn btn-primary" href={`mailto:${profile.email}`}>
                ✉ {profile.email}
              </a>
              <a
                className="btn btn-ghost"
                href={profile.links.linkedin}
                target="_blank"
                rel="noreferrer"
              >
                <Icon name="linkedin" /> LinkedIn
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/* ---------- footer ---------- */
function Footer() {
  return (
    <footer className="footer">
      Designed &amp; built with <span className="heart">♥</span> by {profile.name} · ©{' '}
      {2026}
    </footer>
  )
}

/* ---------- inline SVG icons ---------- */
function Icon({ name }) {
  const common = {
    width: 20,
    height: 20,
    viewBox: '0 0 24 24',
    fill: 'currentColor',
  }
  if (name === 'github')
    return (
      <svg {...common}>
        <path d="M12 .5C5.7.5.5 5.7.5 12c0 5.1 3.3 9.4 7.9 10.9.6.1.8-.2.8-.6v-2c-3.2.7-3.9-1.5-3.9-1.5-.5-1.3-1.3-1.7-1.3-1.7-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.7 1.3 3.4 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.3 1.2a11.5 11.5 0 016 0C17.3 4.7 18.3 5 18.3 5c.6 1.6.2 2.8.1 3.1.8.8 1.2 1.8 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6 4.6-1.5 7.9-5.8 7.9-10.9C23.5 5.7 18.3.5 12 .5z" />
      </svg>
    )
  if (name === 'linkedin')
    return (
      <svg {...common}>
        <path d="M20.45 20.45h-3.56v-5.57c0-1.33 0-3.04-1.85-3.04s-2.14 1.45-2.14 2.94v5.67H9.35V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.07 2.07 0 110-4.13 2.07 2.07 0 010 4.13zM7.12 20.45H3.55V9h3.57v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
      </svg>
    )
  if (name === 'mail')
    return (
      <svg {...common}>
        <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
      </svg>
    )
  if (name === 'phone')
    return (
      <svg {...common}>
        <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.6.1.4 0 .7-.2 1l-2.3 2.2z" />
      </svg>
    )
  if (name === 'external')
    return (
      <svg {...common} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
        <polyline points="15 3 21 3 21 9" />
        <line x1="10" y1="14" x2="21" y2="3" />
      </svg>
    )
  return null
}

/* ---------- app ---------- */
export default function App() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })

  return (
    <>
      <div className="bg-canvas" />
      <div className="blob b1" />
      <div className="blob b2" />
      <div className="blob b3" />
      <div className="grain" />
      <Cursor />

      {/* scroll progress bar */}
      <motion.div
        style={{
          scaleX,
          transformOrigin: '0%',
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          height: 3,
          background: 'var(--grad)',
          zIndex: 200,
        }}
      />

      <Nav />
      <main>
        <Hero />
        <Stats />
        <TechMarquee />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Certifications />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
