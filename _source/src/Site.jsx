import React, { useEffect, useRef, useState, createContext, useContext } from 'react'
import { motion, AnimatePresence, useScroll, useTransform, useMotionValueEvent, useReducedMotion } from 'framer-motion'
import Lenis from 'lenis'
import { JOURNEYS, PLACES, HOURS, INCLUDED, PRACTICES, STEPS, FAQ, CREDITS } from './data.js'
import { Icon } from './icons.jsx'

const ease = [0.16, 1, 0.3, 1]
const LenisCtx = createContext(null)

function Lines({ lines, className = '', delay = 0, as = 'h2', inView = true }) {
  const M = motion[as]
  const child = i => ({ hidden: { y: '110%' }, show: { y: '0%', transition: { duration: 1.2, ease, delay: delay + i * 0.09 } } })
  const trig = inView ? { whileInView: 'show', viewport: { once: true, margin: '-40px' } } : { animate: 'show' }
  return (
    <M className={className} initial="hidden" {...trig}>
      {lines.map((l, i) => (
        <span className="ln" key={i}><motion.span className="ln-in" variants={child(i)}>{l}</motion.span></span>
      ))}
    </M>
  )
}
function Fade({ children, delay = 0, y = 24, className = '', as = 'div' }) {
  const M = motion[as]
  return <M className={className} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 1.1, ease, delay }}>{children}</M>
}
function Photo({ src, alt, className = '', strength = 7, priority = false }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [`-${strength}%`, `${strength}%`])
  return (
    <motion.figure ref={ref} className={`photo ${className}`}
      initial={{ clipPath: 'inset(14% 6% 14% 6%)' }} whileInView={{ clipPath: 'inset(0% 0% 0% 0%)' }}
      viewport={{ once: true, margin: '-40px' }} transition={{ duration: 1.6, ease }}>
      <motion.img src={src} alt={alt} style={{ y, scale: 1 + strength / 50 }} loading={priority ? 'eager' : 'lazy'} decoding="async" />
    </motion.figure>
  )
}

function Header({ onOpenContact }) {
  const { scrollY } = useScroll()
  const [hidden, setHidden] = useState(false)
  const [dark, setDark] = useState(true)
  const [open, setOpen] = useState(false)
  const lenis = useContext(LenisCtx)
  useMotionValueEvent(scrollY, 'change', v => {
    const prev = scrollY.getPrevious() ?? 0
    setHidden(v > prev && v > 400 && !open)
    setDark(v < window.innerHeight - 90)
  })
  const go = (e, id) => { e.preventDefault(); setOpen(false); const el = document.getElementById(id); if (!el) return; lenis?.current ? lenis.current.scrollTo(el, { offset: -70 }) : el.scrollIntoView() }
  const links = [['journeys', 'Journeys'], ['places', 'Places'], ['ethos', 'Ethos'], ['experience', 'The experience'], ['founder', 'Founder']]
  return (
    <motion.header className={`hd ${dark ? 'on-dark' : 'on-light'} ${open ? 'menu-open' : ''}`} animate={{ y: hidden ? '-110%' : '0%' }} transition={{ duration: 0.5, ease }}>
      <a href="#top" className="brand" onClick={e => go(e, 'top')} aria-label="One Aham, home">
        <span className="brand-w">One Aham</span>
        <span className="brand-d" lang="sa">अहम्</span>
      </a>
      <nav className="hd-nav" aria-label="Main">
        {links.map(([id, l]) => <a key={id} href={`#${id}`} onClick={e => go(e, id)}>{l}</a>)}
      </nav>
      <button type="button" className="hd-cta" onClick={onOpenContact}>Request an invitation</button>
      <button type="button" className="hd-menu" aria-expanded={open} aria-label="Menu" onClick={() => setOpen(o => !o)}><span /><span /></button>
      <AnimatePresence>
        {open && (
          <motion.nav className="mob" aria-label="Mobile" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
            {links.map(([id, l], i) => (
              <motion.a key={id} href={`#${id}`} onClick={e => go(e, id)} initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.08 * i, duration: 0.7, ease }}>{l}</motion.a>
            ))}
            <button type="button" className="btn light" onClick={() => { setOpen(false); onOpenContact() }}>Request an invitation</button>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  )
}

function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])
  const o = useTransform(scrollYProgress, [0, 0.7], [1, 0])
  return (
    <section className="hero" ref={ref} id="top">
      <motion.div className="hero-img" style={{ y }}>
        <motion.img src="img/ganga-dawn.webp" alt="A boat on the Ganga at Varanasi at sunrise, birds rising around it" initial={{ scale: 1.18 }} animate={{ scale: 1.04 }} transition={{ duration: 3.2, ease }} />
      </motion.div>
      <div className="hero-shade" />
      <motion.div className="hero-in" style={{ opacity: o }}>
        <motion.p className="hero-mantra" lang="sa" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2, duration: 1.6 }}>
          असतो मा सद्गमय
          <span lang="en">Lead me from the unreal to the real. Brihadaranyaka Upanishad</span>
        </motion.p>
        <p className="kicker hero-k">Private spiritual journeys in India · By invitation</p>
        <Lines as="h1" className="hero-h" inView={false} delay={0.35} lines={['The journey', 'inward.']} />
        <motion.div className="hero-foot" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1, duration: 1.2, ease }}>
          <p>Three to nine nights in India’s most sacred places, with its living teachers and its silence. Built around one person. Accompanied by the founder from the aircraft door to the aircraft door.</p>
          <a href="#journeys" className="scroll-cue" aria-label="Scroll to the journeys"><span /></a>
        </motion.div>
      </motion.div>
    </section>
  )
}

function Mantra() {
  const text = 'ॐ असतो मा सद्गमय · तमसो मा ज्योतिर्गमय · मृत्योर्मा अमृतं गमय · '
  return (
    <section className="mantra" aria-label="A verse from the Brihadaranyaka Upanishad">
      <div className="mq" aria-hidden="true">
        <motion.div className="mq-in" animate={{ x: ['0%', '-50%'] }} transition={{ duration: 70, ease: 'linear', repeat: Infinity }}>
          <span lang="sa">{text.repeat(3)}</span><span lang="sa">{text.repeat(3)}</span>
        </motion.div>
      </div>
      <p className="mq-tr">From the unreal lead me to the real. From darkness lead me to light. From death lead me to the deathless.</p>
    </section>
  )
}

function Intro() {
  return (
    <section className="intro wrap" id="about">
      <div className="intro-l">
        <Fade><p className="deva-xl" lang="sa">अहम्</p></Fade>
        <Fade delay={0.15}><p className="gloss"><i>aham</i>, Sanskrit for “I”. The single “I” beneath every role a person plays.</p></Fade>
      </div>
      <div className="intro-r">
        <p className="kicker">One Aham</p>
        <Lines className="h-l" lines={['For those who have achieved', 'everything, and sense', 'there is more.']} />
        <Fade delay={0.2} className="intro-p">
          <p>Sooner or later a different question arrives. Not “what have I done?” but “who has been doing it?” India spent five thousand years on that question, and the places where it was lived are still standing and still in use.</p>
          <p>One Aham walks a very few people down those paths, privately and step by step. We put the best conditions on earth around you: the places, the teachers, the silence. Then we step back.</p>
        </Fade>
        <div className="stats">
          {[['3–9', 'nights'], ['1–4', 'guests, never a group'], ['12', 'journeys a year']].map(([n, l], i) => (
            <Fade key={l} delay={0.1 * i} className="stat"><span className="stat-n">{n}</span><span className="stat-l">{l}</span></Fade>
          ))}
        </div>
      </div>
    </section>
  )
}

function JourneyCard({ j, onOpen, i }) {
  return (
    <Fade delay={(i % 3) * 0.08} className={`jc ${j.featured || j.wide ? 'jc-feat' : ''}`}>
      <button type="button" className="jc-btn" onClick={() => onOpen(j.id)} aria-label={`${j.name}, ${j.nights} nights. View the itinerary`}>
        <div className="jc-img"><img src={j.img} alt="" loading="lazy" /><span className="jc-n">{j.nights} nights</span>{j.season && <span className="jc-s">Seasonal</span>}</div>
        <div className="jc-body">
          <p className="jc-deva" lang="sa">{j.deva}</p>
          <h3>{j.name}</h3>
          <p className="jc-route">{j.route.join('  ·  ')}</p>
          <p className="jc-line">{j.line}</p>
          <span className="jc-more">{j.onRequest ? 'Itinerary on request' : 'View the itinerary'}<svg viewBox="0 0 24 10" width="24" height="10" aria-hidden="true"><path d="M0 5h22M18 1l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1" /></svg></span>
        </div>
      </button>
    </Fade>
  )
}

const ROUTE = [
  ['Delhi', 'दिल्ली', 'Arrive', 'Helicopter, about an hour'],
  ['Rishikesh', 'ऋषिकेश', 'Two nights', 'Private jet, about 1 h 20'],
  ['Kashi', 'काशी', 'One night', 'Private jet and helicopter'],
  ['Arunachala', 'अरुणाचल', 'Two nights', 'Helicopter, about 30 min'],
  ['Pondicherry', 'पुदुच्चेरी', 'One night', 'Helicopter down the coast'],
  ['The sea', 'सागर', 'One night', 'An hour by car'],
  ['Chennai', 'चेन्नई', 'Depart', ''],
]
function RouteLine() {
  return (
    <figure className="rl" aria-label="How the Signature journey moves, north to south">
      <p className="kicker">North to south, in one sweep</p>
      <div className="rl-track">
        <motion.span className="rl-bar" initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }} viewport={{ once: true }} transition={{ duration: 2.6, ease }} />
        <ol>
          {ROUTE.map(([n, d, nights, how], i) => (
            <motion.li key={n} initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.25 + i * 0.3, duration: 0.9, ease }}>
              <span className="rl-dot" />
              <div className="rl-stop"><span className="rl-n">{n}</span><span className="rl-d" lang="sa">{d}</span><span className="rl-nights">{nights}</span></div>
              {how && <p className="rl-how">{how}</p>}
            </motion.li>
          ))}
        </ol>
      </div>
    </figure>
  )
}

function Itinerary({ j, onClose, onContact }) {
  const closeRef = useRef(null)
  useEffect(() => {
    closeRef.current?.focus()
    const k = e => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k)
  }, [onClose])
  return (
    <motion.div className="itin" role="dialog" aria-modal="true" aria-label={`${j.name} itinerary`} data-lenis-prevent
      initial={{ y: '100%' }} animate={{ y: '0%' }} exit={{ y: '100%' }} transition={{ duration: 0.9, ease }}>
      <button ref={closeRef} type="button" className="itin-x" onClick={onClose} aria-label="Close the itinerary"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" stroke="currentColor" strokeWidth="1.2" /></svg></button>
      <div className="itin-hero">
        <img src={j.img} alt="" />
        <div className="itin-hero-t">
          <p className="kicker">{j.nights} nights · {j.route[0]} to {j.route[j.route.length - 1]}</p>
          <h2>{j.name}</h2>
          <p className="itin-deva" lang="sa">{j.deva}</p>
        </div>
      </div>
      <div className="itin-body wrap">
        <div className="itin-top">
          <p className="itin-line">{j.line}</p>
          <dl className="facts">
            {j.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
          </dl>
        </div>
        <ol className="stops" aria-label="Route">
          {j.route.map((r, i) => <li key={r}><span className="stop-dot" />{r}{i < j.route.length - 1 && <span className="stop-line" />}</li>)}
        </ol>
        {j.days.length > 0 ? (
          <div className={`days-wrap ${j.id === 'signature' ? 'with-map' : ''}`}>
            {j.id === 'signature' && <RouteLine />}
            <ol className="days">
              {j.days.map(([t, where, txt, stay], i) => (
                <motion.li key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 + i * 0.07, duration: 0.9, ease }}>
                  <div className="day-h"><span className="day-num">Day {i + 1}</span><span className="day-where">{where}</span></div>
                  <h3>{t}</h3>
                  <p>{txt}</p>
                  {stay && <p className="day-stay"><span>Overnight</span>{stay}</p>}
                </motion.li>
              ))}
            </ol>
          </div>
        ) : (
          <p className="itin-req">This journey is designed afresh for each guest after the conversation. Monasteries at dawn, a lama, silence at altitude, prayer flags in a dry wind.</p>
        )}
        <div className="itin-inc">
          <h3>Included on every journey</h3>
          <ul>{INCLUDED.map(([, k]) => <li key={k}>{k}</li>)}</ul>
          <p>Every session is offered, never required. The route is a starting point: the conversation with the founder decides the final shape.</p>
          <button type="button" className="btn" onClick={onContact}>Request an invitation</button>
        </div>
      </div>
    </motion.div>
  )
}

function Journeys({ onOpen }) {
  return (
    <section className="journeys" id="journeys">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <p className="kicker">The journeys</p>
            <Lines className="h-l" lines={['We decide everything.', 'You only have to arrive.']} />
          </div>
          <Fade className="sec-head-p"><p>One spine through India, cut to the length you need. A private jet between regions and a helicopter within them, never more than about an hour by road. Never more than three days in one place. Planned to the minute, felt as unhurried.</p></Fade>
        </div>
        <div className="jgrid">
          {JOURNEYS.map((j, i) => <JourneyCard key={j.id} j={j} i={i} onOpen={onOpen} />)}
        </div>
      </div>
    </section>
  )
}

function Places() {
  return (
    <section className="places" id="places">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <p className="kicker">The places</p>
            <Lines className="h-l" lines={['Where the silence is so old', 'it has weight.']} />
          </div>
        </div>
      </div>
      {PLACES.map(([name, deva, tr, img, txt], i) => (
        <article key={name} className={`place ${i % 2 ? 'rev' : ''}`}>
          <Photo src={img} alt={name} className="place-img" />
          <div className="place-t">
            <Fade><p className="place-deva" lang="sa">{deva}</p></Fade>
            <Fade delay={0.08}><p className="place-tr">{tr}</p></Fade>
            <Lines as="h3" className="place-h" lines={[name]} />
            <Fade delay={0.15}><p className="place-p">{txt}</p></Fade>
          </div>
        </article>
      ))}
    </section>
  )
}

function Ethos() {
  return (
    <section className="ethos" id="ethos">
      <Photo src="img/aarti-priest.webp" alt="A priest raises a many-tiered lamp during the evening aarti in Varanasi" className="ethos-img" strength={9} />
      <div className="ethos-t">
        <p className="kicker">The ethos</p>
        <Lines className="h-l" lines={['Not a retreat.', 'Not a therapy.', 'A catalyst.']} />
        <Fade delay={0.15} className="ethos-p">
          <p>We have no religion to sell, no doctrine, no list of rules. Go to your church, your mosque, your temple. This is about the God you find in your own heart, and the anchor that holds when everything else moves.</p>
          <p>We are mortal. Most people meet that truth at eighty, in a hospital bed. It is better met now, while you are strong, curious and alive.</p>
          <p>High achievers rarely want to be told what to do, so we lay out the whole table: teachers, traditions, places, practices. You take what speaks to you. What rises in you is yours.</p>
        </Fade>
        <Fade delay={0.25}><blockquote className="ethos-q"><span lang="sa">तत् त्वम् असि</span>Tat tvam asi. You are that. <cite>Chandogya Upanishad</cite></blockquote></Fade>
        <Fade delay={0.3}><p className="nots">Not therapy · Not religion · Not a guru · Not a cure · Not enlightenment</p></Fade>
      </div>
    </section>
  )
}

function ADay() {
  return (
    <section className="aday">
      <div className="wrap">
        <div className="sec-head">
          <div><p className="kicker">A day</p><Lines className="h-l" lines={['Planned to the minute.', 'Felt as unhurried.']} /></div>
          <Fade className="sec-head-p"><p>Every session is offered, never required. If you would rather sleep through the four o’clock walk, the walk waits for you.</p></Fade>
        </div>
        <ol className="hours">
          {HOURS.map(([t, h, v], i) => (
            <Fade as="li" key={t} delay={i * 0.07}><span className="hr-t">{t}</span><h3>{h}</h3><p>{v}</p></Fade>
          ))}
        </ol>
      </div>
    </section>
  )
}

function Experience() {
  return (
    <section className="exp" id="experience">
      <div className="wrap">
        <div className="sec-head">
          <div><p className="kicker">The experience</p><Lines className="h-l" lines={['Every detail of the world handled,', 'so you can finally put it down.']} /></div>
        </div>
        <div className="inc">
          {INCLUDED.map(([ic, k, v], i) => (
            <Fade key={k} delay={(i % 4) * 0.07} className="inc-i"><Icon name={ic} /><h3>{k}</h3><p>{v}</p></Fade>
          ))}
        </div>
        <div className="made">
          <Photo src="img/monk.webp" alt="Hands holding a mala of prayer beads behind a red robe" className="made-img" strength={6} />
          <div className="made-t">
            <p className="kicker">Made for you</p>
            <Lines as="h3" className="h-m" lines={['Nothing generic.', 'Everything can be carried home.']} />
            <Fade delay={0.1}>
              <dl className="made-dl">
                <div><dt>Before</dt><dd>A jyotishi reads your birth chart, and it shapes the design. Clothes made to measure in cotton and khadi, your name stitched inside the collar. A handwritten letter.</dd></div>
                <div><dt>Each morning</dt><dd>A small card by the bed: a line, a question, a thought for the day.</dd></div>
                <div><dt>Along the way</dt><dd>A mala and a stone chosen from your chart. A hand-bound diary no one else will read. Sacred ash from Arunachala. Ganga water in copper.</dd></div>
                <div><dt>After</dt><dd>The Record, the Map, and a call at thirty days and at ninety. Nothing else unless you reach out.</dd></div>
              </dl>
            </Fade>
          </div>
        </div>
        <div className="prac">
          <div className="prac-h"><p className="kicker">Practices</p><Lines as="h3" className="h-m" lines={['A palette, not a menu.']} /><Fade><p>The conversation tells us which few are yours. Each is offered as an experience, never as a belief.</p></Fade></div>
          <ul className="prac-l">
            {PRACTICES.map(([a, b], i) => <Fade as="li" key={a} delay={(i % 2) * 0.05}><span>{a}</span><span>{b}</span></Fade>)}
          </ul>
        </div>
      </div>
    </section>
  )
}

function Founder() {
  return (
    <section className="founder" id="founder">
      <div className="wrap founder-in">
        <p className="kicker">The founder</p>
        <Lines className="h-xl" lines={['Twenty years of searching,', 'handed to one person', 'at a time.']} />
        <div className="founder-cols">
          <Fade><p>For twenty years she worked corporate jobs, sixteen hours a day, and every hour left over went into this. No marriage, no children. She travelled the world meeting teachers and sitting in places people call holy, looking for her own truth. Most of those places are in no guidebook. Some take no visitors. Some take no money.</p></Fade>
          <Fade delay={0.1}><p>What she learned is that there are many paths, and the one that works is the one that fits you. She walks every journey herself, from the aircraft door to the aircraft door, and speaks only when it helps.</p></Fade>
        </div>
        <Fade delay={0.15}><blockquote className="fq">“I would rather change one life completely than touch a million lightly.”</blockquote></Fade>
      </div>
    </section>
  )
}

function Invitation({ onContact }) {
  return (
    <section className="invite" id="invitation">
      <div className="wrap">
        <div className="sec-head">
          <div><p className="kicker">The invitation</p><Lines className="h-l" lines={['Not everyone is invited.']} /></div>
          <Fade className="sec-head-p"><p>These are the most sacred places in India, and the teachers are not attractions. So the guest is chosen, not sold to. Paying is not enough.</p></Fade>
        </div>
        <ol className="steps">
          {STEPS.map(([k, v], i) => (
            <Fade as="li" key={k} delay={i * 0.08}><span className="st-n" lang="sa">{['प्रथम', 'द्वितीय', 'तृतीय', 'चतुर्थ'][i]}</span><h3>{k}</h3><p>{v}</p></Fade>
          ))}
        </ol>
        <Fade className="refuse"><p><b>We do not invite</b> anyone in psychiatric crisis or battling addiction, anyone seeking enlightenment, miracles or guaranteed results, or anyone who wants to be seen doing this.</p></Fade>
        <Fade><button type="button" className="btn light" onClick={onContact}>Request an invitation</button></Fade>
      </div>
    </section>
  )
}

function Questions() {
  const [open, setOpen] = useState(0)
  return (
    <section className="qs">
      <div className="wrap qs-in">
        <div><p className="kicker">Questions</p><Lines className="h-l" lines={['What people', 'ask first.']} /></div>
        <ul className="faq">
          {FAQ.map(([q, a], i) => (
            <li key={q}>
              <button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
                <span>{q}</span><motion.span className="fx" aria-hidden="true" animate={{ rotate: open === i ? 45 : 0 }} transition={{ duration: 0.4, ease }}>+</motion.span>
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.55, ease }} className="faq-a">
                    <p>{a}</p>
                  </motion.div>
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
      <Photo src="img/coast.webp" alt="The Coromandel coast from above, waves on a wide beach" className="close-img" strength={8} />
      <div className="close-shade" />
      <div className="close-t">
        <Lines className="h-xl" lines={['No one will know you came.', 'No one will know you left.']} />
        <Fade delay={0.3}><button type="button" className="btn light" onClick={onContact}>Request an invitation</button></Fade>
      </div>
    </section>
  )
}

function Contact({ onClose }) {
  const ref = useRef(null)
  useEffect(() => { ref.current?.focus(); const k = e => { if (e.key === 'Escape') onClose() }; window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k) }, [onClose])
  return (
    <motion.div className="ct-bg" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <motion.div className="ct" role="dialog" aria-modal="true" aria-label="Request an invitation" data-lenis-prevent onClick={e => e.stopPropagation()}
        initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 20, opacity: 0 }} transition={{ duration: 0.7, ease }}>
        <button ref={ref} type="button" className="itin-x" onClick={onClose} aria-label="Close"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" stroke="currentColor" strokeWidth="1.2" /></svg></button>
        <p className="kicker">Request an invitation</p>
        <h2>If you were sent here, you know how to reach us.</h2>
        <p>Write to the founder directly, or ask the person who sent you to make the introduction. Mention who sent you, and how we should reach you or your office. Every note is read by her, personally.</p>
        <a className="btn" href="mailto:invite@oneaham.com">Write to the founder</a>
        <p className="ct-addr">invite@oneaham.com</p>
        <p className="ct-note">Placeholder address until the domain is live.</p>
      </motion.div>
    </motion.div>
  )
}

function Footer() {
  return (
    <footer className="ft">
      <div className="wrap ft-in">
        <div className="ft-brand"><span className="brand-w">One Aham</span><span className="brand-d" lang="sa">अहम्</span><p>Private spiritual journeys in India. Twelve guests a year, by invitation only.</p></div>
        <div className="ft-cr"><p className="kicker">Photography</p><p>{CREDITS.map(([n, w]) => `${w}, ${n}`).join(' · ')}. Via Unsplash.</p></div>
      </div>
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
    const l = new Lenis({ lerp: 0.085, smoothWheel: true }); lenis.current = l
    let id; const raf = t => { l.raf(t); id = requestAnimationFrame(raf) }; id = requestAnimationFrame(raf)
    return () => { cancelAnimationFrame(id); l.destroy(); lenis.current = null }
  }, [reduce])
  useEffect(() => {
    const busy = openId || contact
    if (lenis.current) busy ? lenis.current.stop() : lenis.current.start()
    document.documentElement.style.overflow = busy ? 'hidden' : ''
  }, [openId, contact])
  useEffect(() => {
    const fromHash = () => { const h = location.hash.slice(1); const j = JOURNEYS.find(x => x.id === h); setOpenId(j ? j.id : null) }
    fromHash(); window.addEventListener('hashchange', fromHash); return () => window.removeEventListener('hashchange', fromHash)
  }, [])
  const openJ = id => { setOpenId(id); try { history.replaceState(null, '', '#' + id) } catch (e) {} }
  const closeJ = () => { setOpenId(null); try { history.replaceState(null, '', location.pathname + location.search) } catch (e) {} }
  const j = JOURNEYS.find(x => x.id === openId)
  return (
    <LenisCtx.Provider value={lenis}>
      <Header onOpenContact={() => setContact(true)} />
      <main>
        <Hero />
        <Mantra />
        <Intro />
        <Journeys onOpen={openJ} />
        <Places />
        <Ethos />
        <ADay />
        <Experience />
        <Founder />
        <Invitation onContact={() => setContact(true)} />
        <Questions />
        <Close onContact={() => setContact(true)} />
      </main>
      <Footer />
      <AnimatePresence>{j && <Itinerary key={j.id} j={j} onClose={closeJ} onContact={() => setContact(true)} />}</AnimatePresence>
      <AnimatePresence>{contact && <Contact onClose={() => setContact(false)} />}</AnimatePresence>
    </LenisCtx.Provider>
  )
}
