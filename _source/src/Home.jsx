import React, { useEffect, useRef, useState, createContext, useContext } from 'react'
import { motion, AnimatePresence, useScroll, useTransform, useMotionValueEvent, useReducedMotion } from 'framer-motion'
import Lenis from 'lenis'
import { JOURNEYS, PLACES, HOURS, INCLUDED, PRACTICES, STEPS, FAQ, CEREMONIES, PRIVACY, PEOPLE, ARC } from './data.js'
const FOUNDER_IMG = null
import { Icon } from './icons.jsx'

const ease = [0.16, 1, 0.3, 1]
const LenisCtx = createContext(null)

function Lines({ lines, className = '', delay = 0, as = 'h2', inView = true }) {
  const M = motion[as]
  const child = i => ({ hidden: { y: '110%' }, show: { y: '0%', transition: { duration: 1.15, ease, delay: delay + i * 0.08 } } })
  const trig = inView ? { whileInView: 'show', viewport: { once: true, margin: '-40px' } } : { animate: 'show' }
  return (
    <M className={className} initial="hidden" {...trig}>
      {lines.map((l, i) => <span className="ln" key={i}><motion.span className="ln-in" variants={child(i)}>{l}</motion.span></span>)}
    </M>
  )
}
function Fade({ children, delay = 0, y = 22, className = '', as = 'div', ...rest }) {
  const M = motion[as]
  return <M className={className} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-50px' }} transition={{ duration: 1, ease, delay }} {...rest}>{children}</M>
}
function Photo({ src, alt, className = '', strength = 6, ratio, style }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [`-${strength}%`, `${strength}%`])
  return (
    <motion.figure ref={ref} className={`photo ${className}`} style={{ aspectRatio: ratio, ...style }}
      initial={{ clipPath: 'inset(10% 5% 10% 5%)' }} whileInView={{ clipPath: 'inset(0% 0% 0% 0%)' }}
      viewport={{ once: true, margin: '-30px' }} transition={{ duration: 1.5, ease }}>
      <motion.img src={src} alt={alt} style={{ y, scale: 1 + strength / 45 }} loading="lazy" decoding="async" />
    </motion.figure>
  )
}
function Title({ children, sub, className = '' }) {
  return (
    <div className={`title ${className}`}>
      <Lines className="h2" lines={Array.isArray(children) ? children : [children]} />
      {sub && <Fade delay={0.1}><p className="title-sub">{sub}</p></Fade>}
    </div>
  )
}

const NAV = [['journeys', 'Journeys'], ['places', 'Places'], ['ceremonies', 'Ceremonies'], ['approach', 'Approach'], ['founder', 'Founder'], ['questions', 'Questions']]

function Header({ onContact }) {
  const { scrollY } = useScroll()
  const [hidden, setHidden] = useState(false)
  const [light, setLight] = useState(false)
  const [open, setOpen] = useState(false)
  const lenis = useContext(LenisCtx)
  useMotionValueEvent(scrollY, 'change', v => {
    const prev = scrollY.getPrevious() ?? 0
    setHidden(v > prev && v > 500)
    setLight(v > window.innerHeight - 80)
  })
  const go = (e, id) => {
    e.preventDefault(); setOpen(false)
    const el = document.getElementById(id); if (!el) return
    lenis?.current ? lenis.current.scrollTo(el, { offset: -60, duration: 1.6 }) : el.scrollIntoView({ behavior: 'smooth' })
  }
  return (
    <>
      <motion.header className={`hd ${light && !open ? 'is-light' : 'is-dark'}`} animate={{ y: hidden && !open ? '-110%' : '0%' }} transition={{ duration: 0.55, ease }}>
        <a href="#top" className="brand" onClick={e => go(e, 'top')} aria-label="One Aham, home">
          <span className="brand-w">One Aham</span>
        </a>
        <nav className="hd-nav" aria-label="Main">
          {NAV.map(([id, l]) => <a key={id} href={`#${id}`} onClick={e => go(e, id)}>{l}</a>)}
        </nav>
        <button type="button" className="hd-cta" onClick={onContact}>Request an invitation</button>
        <button type="button" className={`hd-menu ${open ? 'x' : ''}`} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(o => !o)}><span /><span /></button>
      </motion.header>
      <AnimatePresence>
        {open && (
          <motion.div id="mobile-menu" className="mob" initial={{ clipPath: 'inset(0 0 100% 0)' }} animate={{ clipPath: 'inset(0 0 0% 0)' }} exit={{ clipPath: 'inset(0 0 100% 0)' }} transition={{ duration: 0.7, ease }}>
            <nav aria-label="Mobile">
              {NAV.map(([id, l], i) => (
                <motion.a key={id} href={`#${id}`} onClick={e => go(e, id)} initial={{ y: 24, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.25 + 0.06 * i, duration: 0.8, ease }}>{l}</motion.a>
              ))}
            </nav>
            <motion.div className="mob-foot" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6, duration: 0.8 }}>
              <button type="button" className="btn light" onClick={() => { setOpen(false); onContact() }}>Request an invitation</button>
              <p lang="sa">अहम्</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

function Hero({ onContact }) {
  const ref = useRef(null)
  const lenis = useContext(LenisCtx)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '16%'])
  const o = useTransform(scrollYProgress, [0, 0.65], [1, 0])
  const toJ = e => { e.preventDefault(); const el = document.getElementById('journeys'); lenis?.current ? lenis.current.scrollTo(el, { offset: -60, duration: 1.8 }) : el.scrollIntoView() }
  return (
    <section className="hero" ref={ref} id="top">
      <motion.div className="hero-img" style={{ y }}>
        <motion.img src="img/cover.webp" alt="A stone pavilion on a still lake at sunset, a small boat and birds in the golden light" initial={{ scale: 1.16 }} animate={{ scale: 1.03 }} transition={{ duration: 3.4, ease }} />
      </motion.div>
      <div className="hero-shade" />
      <motion.div className="hero-in" style={{ opacity: o }}>
        <div className="hero-top">
          <motion.p className="hero-pre" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3, duration: 1.2 }}>Bespoke spiritual journeys in India</motion.p>
          <Lines as="h1" className="hero-h" inView={false} delay={0.4} lines={['A date with', 'the divine.']} />
        </div>
        <motion.div className="hero-row" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.05, duration: 1.2, ease }}>
          <p>You have built it, owned it, achieved it. And still, in the quiet hours, the search returns: for meaning, for stillness, for something no success has given you. That search deserves the same care as everything else in your life. A spiritual journey made for you alone: your sacred places, your teachers, your rites, your pace, and a private jet whenever you want one. One to four guests, by invitation, with the founder at your side.</p>
          <div className="hero-ctas">
            <a href="#journeys" className="btn light" onClick={toJ}>Explore the journeys</a>
            <button type="button" className="txt-link light" onClick={onContact}>Request an invitation</button>
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}

function About() {
  const how = [
    ['The conversation', 'The first step: a confidential chat with the founder on what kind of inner exploration you may be looking for. And sometimes all the wrong reasons are the right ones for taking the inner plunge.'],
    ['The design', 'The journey is customised for you, depending on your unique needs and interests, so you can experience stillness and inner realisations in the sacred and ancient places of the country.'],
    ['The journey', 'Each moment of your time in India is prepared and planned for. From the moment you step off the aircraft, every little detail is arranged for you in advance. Your only job is to let go and allow yourself to be immersed in a spirituality of your own making.'],
  ]
  return (
    <section className="about" id="about">
      <div className="wrap about-in">
        <div className="about-l">
          <Lines className="h2" lines={['One Aham']} />
          <Fade delay={0.1}><p className="about-deva"><span lang="sa">अहम्</span> Aham in Sanskrit translates into “I am”, referring to the supreme self, and not the small egoistic personality bound by its patterns.</p></Fade>
        </div>
        <div className="about-r">
          <Fade><p className="lead">In the middle of it all, have you paused and wondered who you are? And what does this all mean?</p></Fade>
          <Fade delay={0.08}><p>India spent five thousand years on that question, and the places where it was answered are still standing, still in use. One Aham opens them to very few people, privately and at your pace, with every condition as close to perfect as this earth allows. No doctrine. No performance. We set the conditions; what rises in you is yours alone. You have known every luxury the world can sell. This is the one it cannot.</p></Fade>
          <Fade delay={0.12}><p>Spiritual travel in India has never been busier, and almost all of it is made for crowds. You were never meant to be one of them. You have spent a lifetime having the finest of everything made to your measure, and your inner life deserves no less. One Aham is spirituality at its full depth, shaped around your being. We listen first, closely and in confidence. Then we build a pilgrimage that exists for you alone.</p></Fade>
        </div>
      </div>
      <div className="wrap">
        <ol className="how">
          {how.map(([k, v], i) => (
            <Fade as="li" key={k} delay={i * 0.08}><span className="how-n">{i + 1}</span><h3>{k}</h3><p>{v}</p></Fade>
          ))}
        </ol>
      </div>
    </section>
  )
}

function JourneyCard({ j, onOpen, i }) {
  return (
    <Fade as="li" delay={(i % 3) * 0.08} className={`jc ${j.wide ? 'jc-wide' : ''} ${j.full ? 'jc-full' : ''}`}>
      <button type="button" className="jc-btn" onClick={() => onOpen(j.id)}>
        <div className="jc-img">
          <img src={j.img} alt="" loading="lazy" />
          <span className="jc-tag">{j.nights} nights{j.season ? ' · Seasonal' : ''}</span>
        </div>
        <div className="jc-body">
          <p className="jc-place">{j.place} <span lang="sa">{j.deva}</span></p>
          <h3>{j.name}</h3>
          <p className="jc-line">{j.line}</p>
          <span className="jc-more">View the journey<svg viewBox="0 0 24 10" width="22" height="10" aria-hidden="true"><path d="M0 5h22M18 1l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1" /></svg></span>
        </div>
      </button>
    </Fade>
  )
}
function Journeys({ onOpen }) {
  const track = useRef(null)
  const step = d => { const el = track.current; if (!el) return; const c = el.querySelector('.jc'); el.scrollBy({ left: d * ((c?.offsetWidth || 300) + 16), behavior: 'smooth' }) }
  return (
    <section className="journeys" id="journeys">
      <div className="wrap">
        <Title sub="Spirituality is not travelling from place to place. Each journey stays in one sacred place for at least five nights, long enough to go deep. You arrive privately, by jet or helicopter if you wish, a private house taken whole is your base, and everything else is within about an hour. The longer journeys move only once or twice.">The journeys</Title>
        <ul className="jgrid" ref={track} tabIndex={0} aria-label="Journeys"
          onKeyDown={e => { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1) }}>
          {JOURNEYS.map((j, i) => <JourneyCard key={j.id} j={j} i={i} onOpen={onOpen} />)}
        </ul>
        <div className="car-nav">
          <button type="button" onClick={() => step(-1)} aria-label="Previous journey"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="1.2" /></svg></button>
          <button type="button" onClick={() => step(1)} aria-label="Next journey"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="1.2" /></svg></button>
        </div>
      </div>
    </section>
  )
}

function Ceremonies() {
  return (
    <section className="cer" id="ceremonies">
      <div className="wrap">
        <Title sub="Private rites, performed by priests from families who have kept them for generations, for you alone. Which ones belong in your journey is decided in the conversation and by your chart.">Private ceremonies</Title>
        <ul className="cer-l">
          {CEREMONIES.map(([d, n, g, t], i) => (
            <Fade as="li" key={n} delay={(i % 4) * 0.06}>
              <p className="cer-d" lang="sa">{d}</p>
              <h3>{n}</h3>
              <p className="cer-g">{g}</p>
              <p className="cer-t">{t}</p>
            </Fade>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Privacy() {
  return (
    <section className="priv" id="privacy">
      <div className="wrap">
        <Title sub="The world knows your name. Here, no one will. Discretion is not a service we add. It is the architecture of every journey.">Your privacy</Title>
        <ul className="priv-l">
          {PRIVACY.map(([k, v], i) => <Fade as="li" key={k} delay={(i % 3) * 0.07}><h3>{k}</h3><p>{v}</p></Fade>)}
        </ul>
      </div>
    </section>
  )
}
function Mantra() {
  const text = 'ॐ असतो मा सद्गमय । तमसो मा ज्योतिर्गमय । मृत्योर्मा अमृतं गमय ॥ '
  return (
    <section className="mantra" aria-label="A prayer from the Brihadaranyaka Upanishad">
      <div className="mq" aria-hidden="true">
        <motion.div className="mq-in" animate={{ x: ['0%', '-50%'] }} transition={{ duration: 80, ease: 'linear', repeat: Infinity }}>
          <span lang="sa">{text.repeat(3)}</span><span lang="sa">{text.repeat(3)}</span>
        </motion.div>
      </div>
      <p className="mq-tr">From the unreal lead me to the real. From darkness lead me to light. From death lead me to the deathless.<span>Brihadaranyaka Upanishad, 1.3.28</span></p>
    </section>
  )
}

function Places() {
  return (
    <section className="places" id="places">
      <div className="wrap"><Title sub="Mountains prayed to for longer than history, a river that carries the dead, caves where people sat until they knew who they were.">The places</Title></div>
      <div className="place-list">
        {PLACES.map(([name, deva, tr, img, ratio, txt, came], i) => (
          <article key={name} className={`place ${i % 2 ? 'rev' : ''}`}>
            <Photo src={img} alt={`${name}`} className="place-img" ratio={ratio} />
            <div className="place-t">
              <Fade><p className="place-deva" lang="sa">{deva}</p></Fade>
              <Lines as="h3" className="place-h" lines={[name]} />
              <Fade delay={0.06}><p className="place-tr">{tr}</p></Fade>
              <Fade delay={0.12}><p className="place-p">{txt}</p></Fade>
              {came && <Fade delay={0.18}><p className="place-came"><span>Who came</span>{came}</p></Fade>}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

const BEFORE = [
  ['Steve Jobs', 'Kainchi Dham, 1974'],
  ['The Beatles', 'Rishikesh, 1968'],
  ['Mark Zuckerberg', 'Kainchi Dham'],
  ['Somerset Maugham', 'Arunachala, 1938'],
  ['Mark Twain', 'Kashi, 1896'],
  ['Henri Cartier\u2011Bresson', 'Pondicherry, 1950'],
  ['Bob Dylan', 'Kasar Devi'],
  ['Swami Vivekananda', 'Kasar Devi, 1890s'],
]
function Before() {
  return (
    <section className="before" aria-labelledby="before-h">
      <div className="wrap">
        <div className="before-h">
          <Lines className="h2" lines={['They came before you']} />
          <Fade delay={0.1}><p className="title-sub">Long before it was fashionable, the restless and the remarkable found their way to these same places. None of them came with us. The places are still there, and so are the teachers.</p></Fade>
        </div>
        <ul className="before-l">
          {BEFORE.map(([n, w], i) => <Fade as="li" key={n} delay={(i % 4) * 0.06}><span className="bf-n">{n}</span><span className="bf-w">{w}</span></Fade>)}
        </ul>
      </div>
    </section>
  )
}

function Approach() {
  return (
    <section className="approach" id="approach">
      <Photo src="img/aarti-crowd.webp" alt="Priests offering the evening aarti on the ghats of Varanasi" className="ap-img" strength={8} />
      <div className="ap-t">
        <Lines className="h2" lines={['Our approach']} />
        <Fade delay={0.1} className="ap-p">
          <p>We are not a retreat, a therapy or a path to enlightenment. We are a catalyst. There is no religion to sell and no list of rules: go to your church, your mosque, your temple. This is about the God you find in your own heart, and the anchor that holds when everything else moves.</p>
          <p>We are mortal. Most people meet that truth at eighty, in a hospital bed. It is better met now, while you are strong, curious and alive.</p>
          <p>You are used to being sold to. We will not do it. We lay out the whole table: teachers, traditions, places, practices, and you choose what speaks to you. Some find a teacher. Everyone leaves with a direction.</p>
        </Fade>
        <Fade delay={0.2}><blockquote className="ap-q"><span lang="sa">तत् त्वम् असि</span><em>Tat tvam asi.</em> You are that.<cite>Chandogya Upanishad</cite></blockquote></Fade>
      </div>
    </section>
  )
}

function ADay() {
  return (
    <section className="aday">
      <div className="wrap">
        <Title sub="Planned to the minute, lived as if there were no clock. Every session is offered, never required: if you would rather sleep through the four o’clock walk, the walk waits for you.">A day on a journey</Title>
        <ol className="hours">
          {HOURS.map(([t, h, v], i) => (
            <Fade as="li" key={t} delay={i * 0.06}><span className="hr-t">{t}</span><div><h3>{h}</h3><p>{v}</p></div></Fade>
          ))}
        </ol>
      </div>
    </section>
  )
}

function Included() {
  return (
    <section className="incl" id="included">
      <div className="wrap">
        <Title sub="The aircraft, the houses, the security, the noise of being who you are: all handled, so you can finally put it down.">What every journey includes</Title>
        <ul className="inc">
          {INCLUDED.map(([ic, k, v], i) => (
            <Fade as="li" key={k} delay={(i % 4) * 0.06} className="inc-i"><Icon name={ic} /><h3>{k}</h3><p>{v}</p></Fade>
          ))}
        </ul>
        <div className="made">
          <Photo src="img/monk.webp" alt="Hands holding a mala of prayer beads" className="made-img" ratio="4 / 5" />
          <div className="made-t">
            <Lines as="h3" className="h3" lines={['Made for each guest']} />
            <Fade delay={0.08}>
              <dl className="made-dl">
                <div><dt>Before</dt><dd>A jyotishi reads your birth chart, and it shapes the design. Clothes made to measure in cotton and khadi, your name stitched inside the collar. A handwritten letter from the founder.</dd></div>
                <div><dt>Each morning</dt><dd>A small card by the bed: a line, a question, a thought for the day.</dd></div>
                <div><dt>Along the way</dt><dd>A mala and a stone chosen from your chart. A hand-bound diary no one else will read. Sacred ash from Arunachala. Ganga water in a copper vessel.</dd></div>
                <div><dt>After</dt><dd>The Record of your days, the Map of where to go next, and a call at thirty days and at ninety.</dd></div>
              </dl>
            </Fade>
          </div>
        </div>
        <div className="prac">
          <div className="prac-h">
            <Lines as="h3" className="h3" lines={['Practices we draw on']} />
            <Fade><p>The conversation tells us which few are yours. Each is offered as an experience, never as a belief.</p></Fade>
          </div>
          <ul className="prac-l">
            {PRACTICES.map(([a, b]) => <li key={a}><span>{a}</span><span>{b}</span></li>)}
          </ul>
        </div>
      </div>
    </section>
  )
}

function Founder() {
  return (
    <section className="founder" id="founder">
      <div className="wrap fd-wrap">
        {FOUNDER_IMG && <Photo src={FOUNDER_IMG} alt="Mrinalini Singh, founder of One Aham" className="fd-img" ratio="4 / 5" />}
        <div className="fd-t">
          <p className="fd-pre">The founder</p>
          <Lines className="h2" lines={['Mrinalini Singh']} />
          <Fade delay={0.08}><p className="lead">Twenty years in the corporate world. But she oriented her existence around seeking the divine, and looking for answers that were not in any textbook.</p></Fade>
          <div className="fd-p">
            <Fade><p>Mrinalini spent two decades at the sharp end of global consulting and start-up advisory, across three continents, in rooms where the stakes were high and the margin for error was small. She built ventures from nothing and was trusted by the people building theirs. By every outside measure, she had arrived.</p></Fade>
            <Fade delay={0.04}><p>It was never the point. The only question that truly held her was the one no success could answer: what lies beneath all of this? What the yogic sciences teach about superconsciousness. How a person breaks past their own limits. What death really is. So she gave it everything she had. Every spare hour, every ounce of energy, went into finding the means and pathways to explore the inner being and to touch stillness.</p></Fade>
            <Fade delay={0.06}><p>The search took her to ashrams, teachers and teachings across India and around the world. Some of those places are in no guidebook. Some take no visitors. Some take no money. Along the way she found notes of peace in existence, and a joy that has nothing to do with achievement.</p></Fade>
            <Fade delay={0.08}><p>One Aham is what she does with it now. She wants others to feel that joy and that peace, to move past what has held them back, to have their own breakthroughs, and to let the rays of superconsciousness come through the cracks. In these early years she walks every journey herself, from the aircraft door to the aircraft door, and speaks only when it helps.</p></Fade>
          </div>
        </div>
      </div>
    </section>
  )
}
function Invitation({ onContact }) {
  return (
    <section className="invite" id="invitation">
      <div className="wrap">
        <Title sub="These are India’s most sacred places, and the teachers in them are not for sale. So guests are chosen, not sold to. Twelve journeys a year, and no more.">How to be invited</Title>
        <ol className="steps">
          {STEPS.map(([k, v], i) => (
            <Fade as="li" key={k} delay={i * 0.07}><span className="st-n" lang="sa">{['१', '२', '३', '४'][i]}</span><h3>{k}</h3><p>{v}</p></Fade>
          ))}
        </ol>
        <Fade className="inv-foot">
          <p>We do not invite anyone in psychiatric crisis or battling addiction, anyone seeking enlightenment, miracles or guaranteed results, or anyone who wants to be seen doing this.</p>
          <button type="button" className="btn light" onClick={onContact}>Request an invitation</button>
        </Fade>
      </div>
    </section>
  )
}

function Questions() {
  const [open, setOpen] = useState(0)
  return (
    <section className="qs" id="questions">
      <div className="wrap qs-in">
        <Lines className="h2" lines={['Questions']} />
        <ul className="faq">
          {FAQ.map(([q, a], i) => (
            <li key={q}>
              <button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
                <span>{q}</span><motion.span className="fx" aria-hidden="true" animate={{ rotate: open === i ? 45 : 0 }} transition={{ duration: 0.4, ease }}>+</motion.span>
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.5, ease }} className="faq-a"><p>{a}</p></motion.div>
                )}
              </AnimatePresence>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Close({ onContact }) {
  return (
    <section className="close">
      <Photo src="img/coast.webp" alt="The Coromandel coast from above" className="close-img" strength={7} />
      <div className="close-shade" />
      <div className="close-t">
        <Lines className="close-h" lines={['No one will know you came.', 'No one will know you left.']} />
        <Fade delay={0.3}><button type="button" className="btn light" onClick={onContact}>Request an invitation</button></Fade>
      </div>
    </section>
  )
}

function Itinerary({ j, onClose, onContact }) {
  const closeRef = useRef(null)
  useEffect(() => {
    closeRef.current?.focus({ preventScroll: true })
    const k = e => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k)
  }, [onClose])
  const rites = CEREMONIES.filter(c => j.rites.includes(c[0]))
  return (
    <motion.div className="itin" role="dialog" aria-modal="true" aria-label={`${j.name}, the journey`} data-lenis-prevent
      initial={{ y: '100%' }} animate={{ y: '0%' }} exit={{ y: '100%' }} transition={{ duration: 0.85, ease }}>
      <div className="itin-bar">
        <span>{j.name}</span>
        <button ref={closeRef} type="button" className="itin-x" onClick={onClose} aria-label="Close the journey">Close<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" stroke="currentColor" strokeWidth="1.3" /></svg></button>
      </div>
      <div className="itin-hero">
        <motion.img src={j.img} alt="" initial={{ scale: 1.12 }} animate={{ scale: 1 }} transition={{ duration: 2, ease }} />
        <div className="itin-hero-t">
          <p className="itin-pre">{j.place} · {j.nights} nights</p>
          <h2>{j.name}</h2>
          <p className="itin-deva" lang="sa">{j.deva}</p>
        </div>
      </div>
      <div className="wrap itin-body">
        <div className="itin-top">
          <p className="itin-line">{j.line}</p>
          <dl className="facts">{j.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        </div>

        <div className="arc" aria-label="The shape of every journey">
          {ARC.map(([d, e], i) => <div key={e} className="arc-i"><span lang="sa">{d}</span><b>{e}</b>{i < ARC.length - 1 && <i aria-hidden="true" />}</div>)}
        </div>

        <section className="itin-sec two">
          <div><h3 className="ih">Where you stay</h3></div>
          <div><p className="ih-lead">{j.base[0]}</p><p className="ih-p">{j.base[1]}</p></div>
        </section>

        {j.days ? (
          <section className="itin-sec">
            <h3 className="ih">Day by day</h3>
            <ol className="days">
              {j.days.map(([d, theme, title, [m, a, e], stay], i) => (
                <li key={i}>
                  <div className="day-side"><span className="day-num">Day {i + 1}</span><span className="day-d" lang="sa">{d}</span><span className="day-theme">{theme}</span></div>
                  <div className="day-main">
                    <h4>{title}</h4>
                    <dl className="dpart">
                      {m && <div><dt>Morning</dt><dd>{m}</dd></div>}
                      {a && <div><dt>Afternoon</dt><dd>{a}</dd></div>}
                      {e && <div><dt>Evening</dt><dd>{e}</dd></div>}
                    </dl>
                    {stay && <p className="day-stay"><span>Night</span>{stay}</p>}
                  </div>
                </li>
              ))}
            </ol>
          </section>
        ) : (
          <section className="itin-sec">
            <h3 className="ih">The journey, place by place</h3>
            <ol className="chap">
              {j.chapters.map(([n, d, nights, base, t], i) => (
                <li key={n}>
                  <span className="chap-n">{['I', 'II', 'III', 'IV'][i]}</span>
                  <div><p className="chap-d" lang="sa">{d}</p><h4>{n}</h4><p className="chap-meta">{nights} · {base}</p><p>{t}</p></div>
                </li>
              ))}
            </ol>
          </section>
        )}

        <section className="itin-sec two">
          <div><h3 className="ih">Private ceremonies</h3><p className="ih-note">Performed for you alone.</p></div>
          <ul className="rites">{rites.map(([d, n, g, t]) => <li key={n}><p className="rite-d" lang="sa">{d}</p><div><b>{n}</b><span>{g}.</span> {t}</div></li>)}</ul>
        </section>

        <section className="itin-sec two">
          <div><h3 className="ih">Arranged privately</h3></div>
          <ul className="acc">{j.access.map(a => <li key={a}>{a}</li>)}</ul>
        </section>

        <section className="itin-sec dark">
          <div className="two in">
            <div><h3 className="ih">Your privacy</h3><p className="ih-note">How every journey is held.</p></div>
            <ul className="pv">{PRIVACY.map(([k, v]) => <li key={k}><b>{k}</b>{v}</li>)}</ul>
          </div>
          <div className="two in ppl">
            <div><h3 className="ih">With you</h3></div>
            <ul className="pv">{PEOPLE.map(([k, v]) => <li key={k}><b>{k}</b>{v}</li>)}</ul>
          </div>
        </section>

        <div className="itin-cta">
          <p>The route is a starting point. Your conversation with the founder, and your chart, decide its final shape. Every session is offered, never required.</p>
          <button type="button" className="btn" onClick={onContact}>Request an invitation</button>
        </div>
      </div>
    </motion.div>
  )
}
const FORM_URL = 'https://formsubmit.co/ajax/mrinmrin@gmail.com'
function Contact({ onClose }) {
  const ref = useRef(null)
  const [state, setState] = useState('idle')
  useEffect(() => { ref.current?.focus({ preventScroll: true }); const k = e => { if (e.key === 'Escape') onClose() }; window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k) }, [onClose])
  const submit = async e => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    if (f.get('_honey')) return
    setState('sending')
    const body = {
      Name: f.get('name'), 'Reply to': f.get('email'), Phone: f.get('phone') || '-', 'Introduced by': f.get('intro') || '-',
      'Journey of interest': f.get('journey'), 'Guests': f.get('guests'), 'Preferred months': f.get('when') || '-', Note: f.get('note') || '-',
      _subject: 'One Aham: a request for an invitation', _template: 'table', _captcha: 'false', _replyto: f.get('email'),
    }
    try {
      const r = await fetch(FORM_URL, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(body) })
      setState(r.ok ? 'sent' : 'error')
    } catch (err) { setState('error') }
  }
  return (
    <motion.div className="ct-bg" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }} onClick={onClose}>
      <motion.div className="ct" role="dialog" aria-modal="true" aria-label="Request an invitation" data-lenis-prevent onClick={e => e.stopPropagation()}
        initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 16, opacity: 0 }} transition={{ duration: 0.7, ease }}>
        <button ref={ref} type="button" className="ct-x" onClick={onClose} aria-label="Close"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" stroke="currentColor" strokeWidth="1.3" /></svg></button>
        <p className="ct-deva" lang="sa">स्वागतम्</p>
        {state === 'sent' ? (
          <div className="ct-done">
            <h2>Thank you.</h2>
            <p>Your note has gone to the founder, and only to her. She reads every one personally and will write to you, or to your office, within two days.</p>
            <button type="button" className="btn" onClick={onClose}>Close</button>
          </div>
        ) : (
          <>
            <h2>Request an invitation</h2>
            <p>Tell us a little about yourself, or have your office write to us. Your note goes to the founder alone, is read by her personally, and is never shared. If someone introduced you, mention them.</p>
            <form className="ct-f" onSubmit={submit}>
              <label><span>Your name</span><input name="name" required autoComplete="name" /></label>
              <label><span>Email, yours or your office’s</span><input name="email" type="email" required autoComplete="email" /></label>
              <label><span>Phone or WhatsApp <i>optional</i></span><input name="phone" type="tel" autoComplete="tel" /></label>
              <label><span>Who introduced you <i>optional</i></span><input name="intro" /></label>
              <div className="ct-row">
                <label><span>Journey of interest</span>
                  <select name="journey" defaultValue="Not sure yet">
                    <option>Not sure yet</option>
                    {JOURNEYS.map(j => <option key={j.id}>{`${j.name}, ${j.nights} nights`}</option>)}
                  </select>
                </label>
                <label><span>Guests</span>
                  <select name="guests" defaultValue="1"><option>1</option><option>2</option><option>3</option><option>4</option></select>
                </label>
              </div>
              <label><span>Preferred months <i>optional</i></span><input name="when" placeholder="For example, February or March 2027" /></label>
              <label><span>Anything you would like her to know <i>optional</i></span><textarea name="note" rows="4" /></label>
              <input type="text" name="_honey" tabIndex={-1} autoComplete="off" className="ct-hp" aria-hidden="true" />
              <button className="btn" type="submit" disabled={state === 'sending'}>{state === 'sending' ? 'Sending' : 'Send to the founder'}</button>
              {state === 'error' && <p className="ct-err" role="alert">The note could not be sent just now. Please try again in a moment.</p>}
            </form>
          </>
        )}
      </motion.div>
    </motion.div>
  )
}

function Footer() {
  const lenis = useContext(LenisCtx)
  const go = (e, id) => { e.preventDefault(); const el = document.getElementById(id); lenis?.current ? lenis.current.scrollTo(el, { offset: -60 }) : el?.scrollIntoView() }
  return (
    <footer className="ft">
      <div className="wrap ft-in">
        <div className="ft-brand"><span className="brand-w">One Aham</span><p>Bespoke spiritual journeys in India. Twelve journeys a year, by invitation only.</p></div>
        <nav aria-label="Footer" className="ft-nav">{NAV.map(([id, l]) => <a key={id} href={`#${id}`} onClick={e => go(e, id)}>{l}</a>)}<a href="#invitation" onClick={e => go(e, 'invitation')}>How to be invited</a><a href="/journal/">Journal</a></nav>
        <p className="ft-deva" lang="sa">अहम्</p>
      </div>
      <div className="wrap ft-base"><span>© {new Date().getFullYear()} One Aham</span><span>No public booking. No guest names, ever.</span></div>
    </footer>
  )
}

export default function App() {
  const [openId, setOpenId] = useState(null)
  const [contact, setContact] = useState(false)
  const lenis = useRef(null)
  const reduce = useReducedMotion()
  useEffect(() => {
    if (reduce) return
    const l = new Lenis({ lerp: 0.09, smoothWheel: true }); lenis.current = l
    let id; const raf = t => { l.raf(t); id = requestAnimationFrame(raf) }; id = requestAnimationFrame(raf)
    return () => { cancelAnimationFrame(id); l.destroy(); lenis.current = null }
  }, [reduce])
  useEffect(() => {
    const busy = openId || contact
    if (lenis.current) busy ? lenis.current.stop() : lenis.current.start()
    document.documentElement.style.overflow = busy ? 'hidden' : ''
  }, [openId, contact])
  useEffect(() => {
    const fromHash = () => { const h = location.hash.slice(1); setOpenId(JOURNEYS.some(x => x.id === h) ? h : null) }
    fromHash(); window.addEventListener('hashchange', fromHash); return () => window.removeEventListener('hashchange', fromHash)
  }, [])
  const openJ = id => { setOpenId(id); try { history.replaceState(null, '', '#' + id) } catch (e) {} }
  const closeJ = () => { setOpenId(null); try { history.replaceState(null, '', location.pathname + location.search) } catch (e) {} }
  const j = JOURNEYS.find(x => x.id === openId)
  const c = () => setContact(true)
  return (
    <LenisCtx.Provider value={lenis}>
      <Header onContact={c} />
      <main>
        <Hero onContact={c} />
        <About />
        <Journeys onOpen={openJ} />
        <Mantra />
        <Places />
        <Before />
        <Approach />
        <Ceremonies />
        <ADay />
        <Included />
        <Privacy />
        <Founder />
        <Invitation onContact={c} />
        <Questions />
        <Close onContact={c} />
      </main>
      <Footer />
      <AnimatePresence>{j && <Itinerary key={j.id} j={j} onClose={closeJ} onContact={c} />}</AnimatePresence>
      <AnimatePresence>{contact && <Contact onClose={() => setContact(false)} />}</AnimatePresence>
    </LenisCtx.Provider>
  )
}
