import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import { reduce, lenisRef } from './motion'
import { FX } from './config'
import { NAV, EMAIL, PHONE, LINKS, RESUME, EXP, SKILLS, EXPERTISE, EDU, AWARDS, PROJECTS } from './data'
import { ILin, IMail, IPhone, IPin, IUser, IDown, SKILL_ICONS, XICONS, EduArt } from './icons'

function Reveal({ children, className = '', delay = 0, n }) {
  const ref = useRef(null)
  const [st, setSt] = useState(0) // 0 hidden, 1 revealed, 2 settled (fast hover transitions)
  useEffect(() => {
    let t
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setSt(1); io.disconnect(); t = setTimeout(() => setSt(2), (delay + 1.1) * 1000) }
    }, { threshold: 0.1 })
    io.observe(ref.current)
    return () => { io.disconnect(); clearTimeout(t) }
  }, [delay])
  return <div ref={ref} className={`rv${st ? ' in' : ''}${st === 2 ? ' done' : ''} ${className}`} style={{ '--d': `${delay}s`, '--n': n }}>{children}</div>
}
function Tilt({ children, max = 8 }) {
  const ref = useRef(null)
  if (!FX.tilt) return children
  const mv = e => {
    if (e.pointerType !== 'mouse') return
    const r = ref.current.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5
    ref.current.style.transform = `rotateY(${x * max * 2}deg) rotateX(${-y * max * 2}deg)`
  }
  return <div className="tw" onPointerMove={mv} onPointerLeave={() => { ref.current.style.transform = '' }}><div ref={ref} className="ti">{children}</div></div>
}
const Cube = ({ cls, faces }) => <div className={`c3 ${cls}`} aria-hidden="true"><div className="cube">{faces.map((f, i) => <b key={i} className={`f${i}`}>{f}</b>)}</div></div>

const Title = ({ children }) => <Reveal className="pill"><h2>{children}</h2></Reveal>

function Header({ theme, onTheme }) {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) setActive(e.target.id) }), { rootMargin: '-35% 0px -60% 0px' })
    NAV.forEach(([id]) => { const el = document.getElementById(id); if (el) io.observe(el) })
    return () => io.disconnect()
  }, [])
  return (
    <header>
      <div className="w"><nav>
        <a className="logo" href="#home">Gautam Gupta</a>
        <ul className={open ? 'o' : ''}>
          {NAV.map(([id, label]) => (
            <li key={id}><a href={`#${id}`} className={active === id ? 'on' : ''} onClick={() => setOpen(false)}>{label}</a></li>
          ))}
        </ul>
        <div className="nb">
          <button className="ib" onClick={onTheme} aria-label="Toggle theme" style={{ color: '#fbbf24' }}>{theme === 'dark' ? '☀' : '☾'}</button>
          <button className="ib menu" onClick={() => setOpen(o => !o)} aria-expanded={open} aria-label="Menu">{open ? '✕' : '☰'}</button>
        </div>
      </nav></div>
    </header>
  )
}

const k = t => <span className="k">{t}</span>, s = t => <span className="s">{t}</span>, o = t => <span className="o">{t}</span>, c = t => <span className="c">{t}</span>
const CODE = [
  [0, <>{k('const')} developer {k('=')} {'{'}</>],
  [1, <>name: {s("'Gautam Gupta'")},</>],
  [1, <>education: {s("'BSc. Information Technology'")},</>],
  [1, <>skills: [{s("'Oracle', 'SQL', 'PL/SQL', 'MySQL', 'Toad', '.NET', 'Python', 'Java'")}],</>],
  [1, <>experience: {s("'3+ years'")},</>],
  [1, <>problemSolver: {o('true')},</>],
  [1, <>quickLearner: {o('true')},</>],
  [1, <><span className="g">hireable: function</span>() {'{'}</>],
  [2, <>{o('return')} (</>],
  [3, <>{c('this.')}problemSolver &amp;&amp;</>],
  [3, <>{c('this.')}quickLearner &amp;&amp;</>],
  [3, <>{c('this.')}skills.length &gt;= {o('5')}</>],
  [2, <>);</>],
  [1, <>{'}'}</>],
  [0, <>{'};'}<span className="cr" /></>],
]

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="blob b1" /><div className="blob b2" />
      <div className="w hg">
        <div>
          <div className="open"><b />Open to work</div>
          <h1 aria-label="Hello, This is Gautam Gupta, I’m a Professional PL/SQL Developer.">
            {[<>Hello,</>, <>This is <span className="gt">Gautam Gupta</span>,</>, <>I’m a Professional <span className="m nw">PL/SQL</span></>, <><span className="m">Developer</span>.</>].map((x, i) => (
              <span className="l" key={i}><span style={{ '--i': i }}>{x}</span></span>
            ))}
          </h1>
          <div className="soc">
            <a href={LINKS.linkedin} aria-label="LinkedIn" target="_blank" rel="noopener noreferrer"><ILin /></a>
            <a href={`mailto:${EMAIL}`} aria-label="Email"><IMail /></a>
          </div>
          <div className="btns">
            <a className="btn" href="#contact">Contact me <IUser /></a>
            <a className="btn p" href={RESUME} download>Get resume <IDown /></a>
          </div>
        </div>
        <div className="hv"><Tilt max={7}><div className="code" aria-hidden="true">
          <div className="bar"><i /><i /><i /></div>
          <div className="ln">{CODE.map(([lv, node], i) => <div key={i} style={{ '--i': i, '--lv': lv }}>{node}</div>)}</div>
        </div></Tilt>
          {FX.cubes && <>
            <Cube cls="c1" faces={['SQL', 'PL', 'DB', 'Toad', '.NET', '{ }']} />
            <Cube cls="c2" faces={['</>', '{ }', 'SQL', 'PL', 'Ora', 'Java']} />
          </>}
        </div>
      </div>
    </section>
  )
}

function About() {
  return (
    <section id="about"><div className="w">
      <Title>About</Title>
      <div className="ab">
        <Reveal className="bx gc">
          <h3>Who I am?</h3>
          <p>My name is <b className="mint">Gautam Gupta</b>. I’m a <b className="pk">Software Developer</b> with 3+ years in the insurance domain, working daily with <b className="pu">Oracle, SQL and PL/SQL</b> on a core insurance web application.</p>
          <p>I develop triggers, functions and stored procedures that eliminated repeat tickets for 10+ recurring issues, automate reports from business requirements, resolve 90+ production queries a week and deploy code across UAT, Pre-Prod and Production. I’m now looking for a PL/SQL Developer role to build on my Oracle and PL/SQL experience.</p>
        </Reveal>
        <Reveal className="avw"><div className="av"><img src="/avatar.jpg" alt="Gautam Gupta" width="520" height="520" /></div></Reveal>
      </div>
    </div></section>
  )
}

function ExpCard({ e, n }) {
  return (
    <Reveal className="ec gc" n={n}>
      <div className="eh">
        <span className="dt">{e.date}</span>
      </div>
      <div className="er"><div className="ic">👤</div><div><h3>{e.role}</h3><p>{e.org} {e.meta && <small>| {e.meta}</small>}</p></div></div>
      <div className="ac"><div><ul>
        {e.points.map((p, i) => <li key={i}>{p[0]}{p[1] && <b>{p[1]}</b>}{p[2]}</li>)}
      </ul></div></div>
    </Reveal>
  )
}

function Skills() {
  const cards = SKILLS.map(([n]) => <div className="sc" key={n}><i>{SKILL_ICONS[n]}</i>{n}</div>)
  return (
    <section id="skills"><div className="w">
      <Title>Skills</Title>
      <Reveal className="mq"><div className="mt">{cards}<div style={{ display: 'contents' }} aria-hidden="true">{cards}</div></div></Reveal>
      <h3 className="dh">Detailed expertise</h3>
      <div className="xg">
        {EXPERTISE.map(([ic, title, desc], i) => (
          <Reveal className="xc gc" key={title} delay={(i % 4) * 0.07}>
            <div className="xh"><i>{XICONS[ic]}</i><h3>{title}</h3></div>
            <p>{desc}</p>
          </Reveal>
        ))}
      </div>
    </div></section>
  )
}

const svgp = { viewBox: '0 0 320 200', preserveAspectRatio: 'xMidYMid slice', 'aria-hidden': true }
const SHOTS = {
  db: () => (
    <svg {...svgp}>
      <rect width="320" height="200" fill="#12101f" /><rect width="320" height="22" fill="#1d1a33" /><circle cx="14" cy="11" r="4" fill="#f87171" /><circle cx="26" cy="11" r="4" fill="#fbbf24" /><circle cx="38" cy="11" r="4" fill="#34d399" />
      <g fill="#c4b5fd">{[[18, 40, 90], [30, 58, 150], [30, 74, 120], [30, 90, 170], [18, 106, 70], [30, 122, 140], [30, 138, 100], [18, 154, 60]].map(([x, y, w], i) => <rect key={i} x={x} y={y} width={w} height="7" rx="3" opacity={i % 3 === 0 ? 1 : .55} />)}</g>
      <rect x="210" y="40" width="96" height="120" rx="8" fill="#1d1a33" /><g fill="#f87171"><rect x="220" y="54" width="60" height="7" rx="3" /></g><g fill="#3b3568">{[72, 88, 104, 120, 136].map(y => <rect key={y} x="220" y={y} width="76" height="7" rx="3" />)}</g>
    </svg>),
  report: () => (
    <svg {...svgp}>
      <rect width="320" height="200" fill="#0f1f1a" /><rect x="14" y="14" width="292" height="26" rx="6" fill="#16332a" /><rect x="24" y="23" width="70" height="8" rx="4" fill="#34d399" />
      <g fill="#16332a">{[0, 1, 2, 3].map(i => <rect key={i} x="14" y={52 + i * 24} width="170" height="18" rx="4" />)}</g>
      <g fill="#2f6f58">{[0, 1, 2, 3].map(i => <rect key={i} x="22" y={57 + i * 24} width={90 + (i * 23) % 60} height="8" rx="3" />)}</g>
      <g fill="#34d399">{[[200, 130, 40], [222, 110, 60], [244, 120, 50], [266, 90, 80]].map(([x, y, h]) => <rect key={x} x={x} y={y + 40 - h + 40} width="16" height={h} rx="2" />)}</g>
    </svg>),
  deploy: () => (
    <svg {...svgp}>
      <rect width="320" height="200" fill="#16102e" />
      <g>{[['UAT', 28, '#60a5fa'], ['Pre-Prod', 120, '#fbbf24'], ['Prod', 222, '#34d399']].map(([t, x, col]) => <g key={t}><rect x={x} y="74" width="72" height="52" rx="10" fill="#241a4d" stroke={col} strokeWidth="2.5" /><text x={x + 36} y="100" dy=".35em" textAnchor="middle" fontFamily="Inter,Arial" fontWeight="700" fontSize="13" fill={col}>{t}</text></g>)}</g>
      <g stroke="#a78bfa" strokeWidth="3" strokeLinecap="round"><path d="M102 100h14M194 100h24" /></g>
      <rect x="28" y="150" width="266" height="8" rx="4" fill="#241a4d" /><rect x="28" y="150" width="190" height="8" rx="4" fill="#7c3aed" />
    </svg>),
}
const Laptop = ({ shot }) => { const S = SHOTS[shot]; return <div className="lap"><div className="scr"><S /></div><div className="bs" /></div> }

function Projects() {
  return (
    <section id="projects"><div className="w">
      <Title>Key Work</Title>
      <div className="tlp">
        {PROJECTS.map((p, i) => (
          <Reveal key={p.name} className={`pj${i % 2 ? ' rev' : ''}`}>
            <div className="pm" style={{ '--pc': p.c }}>
              {p.url ? <a className="tip" href={p.url} target="_blank" rel="noopener noreferrer">{p.name} ↗</a> : <span className="tip">{p.name}</span>}
              <Tilt max={6}><Laptop shot={p.shot} /></Tilt>
            </div>
            <div className="pt" style={{ '--pc': p.c }}>
              <h3>{p.name}</h3><h4>{p.sub}</h4><p>{p.text}</p>
              <div className="hs">{p.tags.map(t => <span key={t}>#{t}</span>)}</div>
            </div>
          </Reveal>
        ))}
      </div>
    </div></section>
  )
}

function Contact() {
  const rows = [
    [<IMail />, `mailto:${EMAIL}`, EMAIL], [<IPhone />, PHONE.href, PHONE.text],
    [<ILin />, LINKS.linkedin, 'LinkedIn', 1], [<IPin />, null, 'Mumbai, India'],
  ]
  return (
    <section id="contact"><div className="w">
      <Title>Contact</Title>
      <Reveal className="card cw gc">
        <h3>Get in touch</h3>
        <p className="lead">If you have any questions or an opportunity that fits my skills, reach out through any of these.</p>
        <div className="ci">
          {rows.map(([ic, href, text, ext]) => {
            const inner = <><i>{ic}</i><span>{text}</span></>
            return href ? <a key={text} href={href} {...(ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{inner}</a> : <div key={text}>{inner}</div>
          })}
        </div>
      </Reveal>
    </div></section>
  )
}

function Spotlight() {
  const o1 = useRef(null), o2 = useRef(null), dt = useRef(null), di = useRef(null)
  useEffect(() => {
    if (matchMedia('(pointer: coarse)').matches || reduce()) return
    const t = { x: innerWidth / 2, y: innerHeight / 3 }, a = { ...t }, b = { ...t }, d = { ...t }
    let ev = null
    const mv = e => { t.x = e.clientX; t.y = e.clientY; ev = e.target }
    const tick = () => {
      if (ev) { const g = ev.closest && ev.closest('.gc'); ev = null; if (g) { const q = g.getBoundingClientRect(); g.style.setProperty('--gx', t.x - q.left + 'px'); g.style.setProperty('--gy', t.y - q.top + 'px') } }
      if (Math.abs(t.x - d.x) + Math.abs(t.y - d.y) + Math.abs(t.x - b.x) + Math.abs(t.y - b.y) < 0.3) return
      a.x += (t.x - a.x) * 0.09; a.y += (t.y - a.y) * 0.09
      b.x += (t.x - b.x) * 0.035; b.y += (t.y - b.y) * 0.035
      d.x += (t.x - d.x) * 0.25; d.y += (t.y - d.y) * 0.25
      o1.current.style.transform = `translate3d(${a.x - 210}px,${a.y - 210}px,0)`
      o2.current.style.transform = `translate3d(${b.x - 300}px,${b.y - 300}px,0)`
      const wx = d.x - 260, wy = d.y - 260
      dt.current.style.transform = `translate3d(${wx}px,${wy}px,0)`
      di.current.style.transform = `translate3d(${-(((wx % 28) + 28) % 28)}px,${-(((wy % 28) + 28) % 28)}px,0)`
    }
    let raf; const loop = () => { tick(); raf = requestAnimationFrame(loop) }; loop()
    addEventListener('pointermove', mv, { passive: true })
    return () => { cancelAnimationFrame(raf); removeEventListener('pointermove', mv) }
  }, [])
  return <><div className="dots" ref={dt}><i ref={di} /></div><div className="orb o2" ref={o2} /><div className="orb o1" ref={o1} /></>
}

function Smooth() {
  useEffect(() => {
    if (!FX.smoothScroll || reduce() || window.self !== window.top) return
    const lenis = new Lenis({ lerp: 0.12, wheelMultiplier: 1.15, anchors: { offset: -84 } })
    lenisRef.current = lenis
    let id
    const raf = t => { lenis.raf(t); id = requestAnimationFrame(raf) }
    id = requestAnimationFrame(raf)
    return () => { cancelAnimationFrame(id); lenis.destroy(); lenisRef.current = null }
  }, [])
  return null
}

function Progress() {
  const ref = useRef(null)
  useEffect(() => {
    let q = false, max = 1
    const calc = () => { max = Math.max(1, document.documentElement.scrollHeight - innerHeight) }
    const f = () => { q = false; ref.current.style.transform = `scaleX(${Math.min(1, window.scrollY / max)})` }
    const on = () => { if (!q) { q = true; requestAnimationFrame(f) } }
    calc(); f()
    window.addEventListener('scroll', on, { passive: true }); window.addEventListener('resize', calc); window.addEventListener('load', calc)
    const t = setTimeout(calc, 1500)
    return () => { clearTimeout(t); window.removeEventListener('scroll', on); window.removeEventListener('resize', calc); window.removeEventListener('load', calc) }
  }, [])
  return <div className="prog" ref={ref} />
}

function BackTop() {
  const [on, setOn] = useState(false)
  useEffect(() => {
    const f = () => setOn(window.scrollY > 500)
    f(); window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])
  return <button id="top" className={on ? 's' : ''} aria-label="Back to top" onClick={() => (lenisRef.current ? lenisRef.current.scrollTo(0) : window.scrollTo({ top: 0, behavior: 'smooth' }))}>↑</button>
}

/* pause looping animations in sections that are off screen */
function Pauser() {
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('off', !e.isIntersecting)), { rootMargin: '150px' })
    document.querySelectorAll('section').forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [])
  return null
}

export default function App() {
  const [theme, setTheme] = useState(() => { try { return localStorage.getItem('th') || 'dark' } catch { return 'dark' } })
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try { localStorage.setItem('th', theme) } catch { /* ignore */ }
  }, [theme])
  return (
    <>
      {FX.cursor && <Spotlight />}
      <Smooth />
      <Progress /><Pauser />
      <Header theme={theme} onTheme={() => setTheme(theme === 'dark' ? 'light' : 'dark')} />
      <main>
        <Hero /><About />
        <section id="experience"><div className="w"><Title>Experiences</Title><div className="cards">{EXP.map((e, i) => <ExpCard key={e.date} e={e} n={i} />)}</div></div></section>
        <Skills />
        <section id="education"><div className="w"><Title>Education</Title>
          <div className="tc">
            <Reveal className="art"><EduArt /></Reveal>
            <div className="cards">{EDU.map(d => (
              <Reveal className="ec gc" key={d.tag}>
                <div className="eh"><span className="dt">{d.date}</span><span className="tg e">{d.tag}</span></div>
                <div className="er"><div className="ic">🎓</div><div><h3>{d.title}</h3><p>{d.school}</p></div></div>
              </Reveal>))}</div>
          </div></div></section>
        <section id="awards"><div className="w"><Title>Awards &amp; Certifications</Title>
          <div className="cards">{AWARDS.map(d => (
            <Reveal className="ec gc" key={d.title}>
              <div className="eh"><span className="dt">{d.date}</span><span className="tg e">{d.tag}</span></div>
              <div className="er"><div className="ic">{d.ic}</div><div><h3>{d.title}</h3><p>{d.note}</p></div></div>
            </Reveal>))}</div>
        </div></section>
        <Projects /><Contact />
      </main>
      <footer><div className="w">© 2026 Gautam Gupta · Mumbai, India</div></footer>
      <BackTop />
    </>
  )
}
