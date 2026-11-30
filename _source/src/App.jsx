import React, { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { DawnScene, Yantra, KolamDefs, Kolam, Tilak, Emblem } from './art.jsx'

const ease = [0.22, 1, 0.36, 1]
function Reveal({ children, delay = 0, className = '', as = 'div' }) {
  const M = motion[as]
  return (
    <M className={className} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.9, ease, delay }}>{children}</M>
  )
}
const dn = n => String(n).replace(/\d/g, d => '०१२३४५६७८९'[d])

const NAV = [['ethos', 'Ethos'], ['immersions', 'Immersions'], ['places', 'Places'], ['practices', 'Practices'], ['care', 'The care'], ['founder', 'Founder']]

const FACTS = [
  ['Who it is for', 'Founders, leaders, artists and athletes. People whose decisions shape thousands of lives, and who are mostly on their own with the biggest questions there are.'],
  ['What it is', 'A private immersion: sacred places, living teachers, practices and silence. No doctrine, no group, no programme. Built for one person or a couple.'],
  ['How long', 'Three, five, seven or nine nights. Never more than three days in one place, usually 24 to 48 hours. Snapshots, not a syllabus.'],
  ['How', 'Private aircraft door to door, the finest room in every place, and the founder beside you throughout. Twelve guests a year.'],
]
const WHY = [
  ['The real thing', 'Not a wellness version. Hills, caves and rivers where people sat for decades, with living teachers who do not take money.'],
  ['Anonymity', 'In a kurta, among millions of pilgrims, nobody looks twice. For someone recognised everywhere else, this alone is rare.'],
  ['Another time', 'A few hours’ flight away, life runs on dawn, fire and bells. Your world cannot follow you in.'],
  ['Discretion as culture', 'Spiritual seeking in India is private and normal. No one asks why you have come.'],
]
const FORMATS = [
  ['3', 'Three nights', 'One region, fully. South: Arunachala and Pondicherry. Or north: the Ganga at Rishikesh and its caves.'],
  ['5', 'Five nights', 'The spine. Arunachala and Pondicherry, then north to Rishikesh and a night in a forest camp.'],
  ['7', 'Seven nights', 'The Signature. Rishikesh, Kashi, Arunachala, Pondicherry, and a last night by the sea.'],
  ['9', 'Nine nights', 'The seven, with space: a whole day of silence on the hill, and a helicopter day into the Himalaya.'],
]
const DAYS = [
  ['river', 'The river', 'Rishikesh', 'Met at the aircraft door in Delhi. Helicopter to Rishikesh, about an hour. At dusk the Ganga aarti, seated close to the water, then dinner on the bank in quiet.', 'A villa with its own pool above the Ganga'],
  ['fire', 'Fire and the cave', 'Rishikesh', 'At dawn a sacred fire on a quiet ghat, lit by a Vedic priest for you alone. Vasishtha’s cave upriver, a private hour, then the white sand. Satsang in the afternoon.', 'Ananda in the Himalayas, a private pool villa'],
  ['fire', 'The city of death', 'Kashi', 'Jet to Varanasi. At dusk a private boat past the burning ghats, where death is in plain sight, then the aarti from the water.', 'Taj Nadesar Palace, taken whole'],
  ['hill', 'To the hill of fire', 'Tiruvannamalai', 'The Ganga at dawn by boat. Jet south, helicopter to Tiruvannamalai. The first sight of Arunachala is from the air. A sound session to sleep.', 'A private estate facing the hill'],
  ['hill', 'Who am I?', 'Arunachala', 'The walk around the hill at four in the morning, about 14 km. A birth chart reading. Virupaksha cave, where Ramana Maharshi sat in silence from 1899 to 1916. Satsang in his line.', 'The estate'],
  ['lotus', 'The Mother’s city', 'Pondicherry', 'Breath at dawn facing the hill. Helicopter to Pondicherry. The Samadhi of Sri Aurobindo and the Mother, then the evening meditation around it.', 'La Villa, all six suites'],
  ['sea', 'The sea', 'The Coromandel coast', 'The Matrimandir at Auroville. Helicopter down the coast. A fire on the sand, good food, and the map of where to go next.', 'Taj Fisherman’s Cove, a sea-view villa'],
]
const PLACES = [
  ['river', 'Rishikesh', 'Where the Ganga leaves the mountains', 'The aarti at dusk, a private fire at dawn, Vasishtha’s cave, a forest camp in the Neelkanth valley.', 'Helicopter from Delhi, about an hour'],
  ['fire', 'Kashi', 'The oldest living city, on the bank of death', 'A boat past the burning ghats, the Ganga at first light, Sarnath where the Buddha first taught.', 'Private jet; the river is 20 minutes away'],
  ['hill', 'Arunachala', 'The hill where Ramana asked, Who am I?', 'The 14 km walk around the hill, his caves, Ramanasramam at dusk, satsang in his line.', 'Jet to Chennai, 45 minutes by helicopter'],
  ['lotus', 'Pondicherry', 'The Mother’s city, and Auroville', 'The Samadhi, the Matrimandir’s chamber of silence, Chidambaram at dawn where Shiva dances as space.', 'Helicopter from the hill, 30 minutes'],
  ['peak', 'The Himalaya', 'Kedarnath, Kumaon, the caves', 'Kedarnath at dawn by helicopter, Kainchi Dham, Kasar Devi, Babaji’s cave under an hour on foot.', 'April to June, September to October'],
  ['stupa', 'Ladakh', 'Monasteries above the rain', 'Tibetan Buddhism as it is still lived, in thin clear air while the monsoon falls on the plains.', 'July and August'],
]
const HOURS = [
  ['4:30', 'Temple bells', 'A small card by the bed with a line for the day.'],
  ['Dawn', 'A teacher comes to you', 'Breath, yoga or chanting for an hour. Then the place, before the crowds.'],
  ['Morning', 'Alone in the place', 'For as long as you want. The founder near, and silent.'],
  ['Midday', 'Nothing scheduled', 'Clean food cooked for you. Rest, the diary, bodywork.'],
  ['Dusk', 'Fire or silence', 'Aarti, satsang or the Samadhi hall.'],
  ['Night', 'Sound to sleep', 'Forty-five minutes, in your room or your tent.'],
]
const PRACTICES = [
  ['Satsang', 'Sitting with a teacher', 'needs presence more than words'],
  ['Self-inquiry', '“Who am I?”, asked at Arunachala', 'wants to go to the root'],
  ['Parikrama', 'Walking around a sacred hill', 'thinks best in motion'],
  ['Cave sitting', 'Meditation where others sat for centuries', 'wants stillness and solitude'],
  ['Mauna', 'A full day of silence', 'talks for a living'],
  ['Aarti and chanting', 'Devotion through fire, sound and beauty', 'is led by the heart'],
  ['Havan', 'A fire ritual for endings', 'needs to let something go'],
  ['Ganga immersion', 'Entering the holy river', 'wants to begin again'],
  ['Seva', 'Anonymous service at an ashram', 'carries guilt, or has only ever been served'],
  ['Ancestral rites', 'Rites for the dead at Kashi', 'is grieving'],
  ['Scripture', 'Time with a scholar of the Gita or the Upanishads', 'needs the mind satisfied first'],
  ['Craft and music', 'A morning with a temple sculptor or a musician', 'buried their creative self to succeed'],
  ['Jyotish', 'A birth chart reading, as a mirror', 'wants a map of their own nature'],
]
const CARE = [
  ['Private aircraft', 'A midsize jet between regions, a twin-engine helicopter within them. Never more than about an hour by road.'],
  ['Where you sleep', 'The finest room in every place, often the whole house. Where no fine hotel exists, we make one with our own team.'],
  ['Teachers come to you', 'The best in each place, for an hour, wherever you are. Met in person by the founder first.'],
  ['Food', 'Clean, vegetarian or not, cooked for you by chefs we place in each region. No alcohol.'],
  ['Security', 'One officer in plain clothes, always a few steps behind. A second for a party of three or four.'],
  ['Health', 'A confidential questionnaire read by a physician before you come, and a doctor on call in every region.'],
  ['Discretion', 'You travel under a codename. Everyone who serves you signs a confidentiality agreement. Teachers are told a guest is coming, never who.'],
  ['The Record', 'If you want it, your days kept in one private book or film. Every file comes to you. We never use any of it.'],
]
const STEPS = [
  ['Introduction', 'Always through someone who knows us. There is no public booking.'],
  ['First call', 'With the founder, 60 to 90 minutes. Why now, what is missing, what you have tried.'],
  ['Questions', 'Health, limits, birth details for the chart, sizes for the kit.'],
  ['Second conversation', 'In person where possible. Both sides decide.'],
  ['The offer', 'A private document: your trail, your teachers, your dates.'],
  ['Acceptance', 'Confidentiality both ways. Half on acceptance, the balance before you arrive.'],
  ['Preparation', 'One call a week before. What to read, what to leave at home.'],
  ['After', 'The Record, the Map, and a call at thirty and ninety days.'],
]
const FAQ = [
  ['Is it religious?', 'No. Nobody on a One Aham journey is told what to believe, read or do. Go to your church, your mosque, your temple. This is about the God you find in your own heart.'],
  ['Do I need any experience?', 'None. Most guests have never meditated. The design starts where you are.'],
  ['Can I bring someone?', 'Up to four people: you and people you know. Never a mixed group.'],
  ['How physical is it?', 'No more than about an hour of easy to moderate walking at a time, and no nights at altitude. Every session is offered, never required.'],
  ['When can I come?', 'All year. The south and the Ganga run every month, the Himalaya from April to June and September to October, Ladakh in July and August.'],
  ['What does it cost?', 'The price is shared privately, in the offer, after the conversation.'],
]
const QA = [
  ['Why are you doing this?', 'Because it is the only thing I have ever really done. For twenty years I worked corporate jobs, sixteen hours a day, and every hour left over went into this. What I learned is that there are many paths, and the one that works is the one that fits you. I want to give someone else the shortcut I never had.'],
  ['How is this different from a guru or a retreat?', 'High achievers rarely want to be told what to do. They want to see the options and choose. So I lay out the whole table: teachers, traditions, places, practices. Some find a teacher. Everyone finds a direction.'],
  ['Why only twelve people a year?', 'Because I am with every guest from the moment they land to the moment they leave. I would rather change one life completely than touch a million lightly.'],
]

function Header() {
  const [solid, setSolid] = useState(false)
  useEffect(() => {
    const f = () => setSolid(window.scrollY > 40)
    f(); window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])
  return (
    <header className={`top ${solid ? 'solid' : ''}`}>
      <a href="#top" className="mark" aria-label="One Aham, back to top">
        <span className="bindu" aria-hidden="true" />
        <span className="word">One Aham</span>
        <span className="deva" aria-hidden="true">अहम्</span>
      </a>
      <nav aria-label="Main" className="nav scroll">
        {NAV.map(([id, l]) => <a key={id} href={`#${id}`}>{l}</a>)}
        <a href="#invitation" className="navcta">Request an invitation</a>
      </nav>
    </header>
  )
}

function Niche({ kind, caption }) {
  return (
    <div className="niche">
      <Kolam id="kolam-gold" />
      <div className="niche-art"><Emblem kind={kind} size={110} /></div>
      {caption && <p className="niche-cap">{caption}</p>}
    </div>
  )
}

function Track() {
  const ref = useRef(null)
  const go = dir => {
    const el = ref.current; if (!el) return
    const card = el.querySelector('.day'); const w = card ? card.offsetWidth + 24 : 400
    el.scrollBy({ left: dir * w, behavior: 'smooth' })
  }
  return (
    <div className="trackwrap">
      <div className="track-head">
        <div>
          <p className="eyebrow">The Signature · seven nights</p>
          <h3 className="h3big">From the mountains to the sea.</h3>
          <p className="lede">Land in Delhi, fly home from Chennai. Fire, then death, then the hill, then the Mother, then the water.</p>
        </div>
        <div className="arrows">
          <button type="button" onClick={() => go(-1)} aria-label="Previous day"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M15 5 L8 12 L15 19" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg></button>
          <button type="button" onClick={() => go(1)} aria-label="Next day"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M9 5 L16 12 L9 19" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg></button>
        </div>
      </div>
      <div className="track" ref={ref} tabIndex={0} aria-label="The seven days, scroll sideways"
        onKeyDown={e => { if (e.key === 'ArrowRight') { e.preventDefault(); go(1) } if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1) } }}>
        {DAYS.map(([k, t, where, txt, sleep], i) => (
          <article className="day" key={i}>
            <div className="day-top">
              <span className="day-n">{dn(i + 1)}</span>
              <span className="day-l">Day {i + 1} · {where}</span>
            </div>
            <Emblem kind={k} size={84} color="#D99A2B" />
            <h4>{t}</h4>
            <p>{txt}</p>
            <p className="sleep"><span>Night</span>{sleep}</p>
          </article>
        ))}
        <article className="day last">
          <span className="day-n">{dn(8)}</span>
          <h4>Home</h4>
          <p>Breakfast by the sea. Chennai airport is an hour away.</p>
        </article>
      </div>
    </div>
  )
}

export default function App() {
  const hero = useRef(null)
  const { scrollYProgress } = useScroll({ target: hero, offset: ['start start', 'end start'] })
  const yArt = useTransform(scrollYProgress, [0, 1], [0, 80])
  return (
    <>
      <KolamDefs id="kolam" />
      <KolamDefs id="kolam-gold" color="#D99A2B" opacity={0.2} />
      <Header />
      <main id="top">
        {/* HERO */}
        <section className="hero" ref={hero}>
          <Kolam id="kolam" />
          <div className="hero-in">
            <div className="hero-copy">
              <motion.p className="eyebrow" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.2 }}>Private immersions in India, by invitation</motion.p>
              <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, ease }}>
                A private journey <em>inward</em>, in India.
              </motion.h1>
              <motion.p className="lede" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, ease, delay: 0.2 }}>
                One Aham takes one to four people at a time to India’s most sacred places, its living teachers and its silence. Three to nine nights, every step planned around you, with the founder beside you from the aircraft door to the aircraft door.
              </motion.p>
              <motion.div className="ctas" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.5 }}>
                <a className="btn" href="#immersions">See the immersions</a>
                <a className="link" href="#invitation">How to be invited</a>
              </motion.div>
            </div>
            <motion.div className="hero-art" style={{ y: yArt }} initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.6, ease }}>
              <DawnScene />
            </motion.div>
          </div>
          <div className="kavi" aria-hidden="true" />
        </section>

        {/* WHAT IT IS */}
        <section className="band red">
          <div className="wrap">
            <Reveal className="statement">
              <p className="eyebrow light">What One Aham is</p>
              <h2>Your achievements are part of you. They are not all of you.</h2>
              <p className="lede">Sooner or later a different question arrives. Not “what have I done?” but “who has been doing it?” India spent five thousand years on that question. One Aham walks a few people down the paths it left, privately and step by step, with every condition as close to perfect as this planet allows.</p>
            </Reveal>
            <div className="facts">
              {FACTS.map(([k, v], i) => (
                <Reveal key={k} delay={i * 0.08} className="fact">
                  <span className="dnum">{dn(i + 1)}</span>
                  <h3>{k}</h3>
                  <p>{v}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* WHY INDIA */}
        <section className="band lime" id="why">
          <div className="wrap split">
            <Reveal className="col-l">
              <p className="eyebrow">Why India</p>
              <h2>Every country has its obsession. India’s was the soul.</h2>
              <p className="lede">The West perfected the outer world, the machine and the market. India spent thousands of years researching one thing: who are we, why are we here, what is the soul, what is breath. Yoga came out of that search. It has been done there before, again and again. The methods exist. The places hold it.</p>
              <p className="sanskrit" lang="sa">कोऽहम्</p>
              <p className="sanskrit-gloss">Ko’ham. Who am I?</p>
            </Reveal>
            <div className="col-r list">
              {WHY.map(([k, v], i) => (
                <Reveal key={k} delay={i * 0.06} className="li">
                  <h3>{k}</h3><p>{v}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ETHOS */}
        <section className="band ash" id="ethos">
          <Kolam id="kolam" />
          <div className="wrap">
            <Reveal className="center">
              <Tilak />
              <p className="eyebrow">The ethos</p>
              <blockquote className="big-quote">They say it takes a thousand lifetimes before a soul even begins to look within. If you are looking, this may be that lifetime.</blockquote>
            </Reveal>
            <div className="three">
              <Reveal className="pillar"><h3>No doctrine</h3><p>We have no religion to sell and no list of rules. Go to your church, your mosque, your temple. This is about the God you find in your own heart, and the anchor that holds when everything else moves.</p></Reveal>
              <Reveal className="pillar" delay={0.08}><h3>Meet it now</h3><p>We are mortal. Most people meet that truth at eighty, in a hospital bed. It is better met now, while you are strong, curious and alive.</p></Reveal>
              <Reveal className="pillar" delay={0.16}><h3>Every door, your choice</h3><p>High achievers rarely want to be told what to do. So we lay out the whole table: teachers, traditions, places, practices. You take what speaks to you.</p></Reveal>
            </div>
            <Reveal className="not">
              <p><span>Not therapy.</span> <span>Not religion.</span> <span>Not a guru.</span> <span>Not a cure.</span> <span>Not enlightenment.</span></p>
              <p className="not-2">A catalyst. We create the conditions. What rises in you is yours.</p>
            </Reveal>
          </div>
        </section>

        {/* IMMERSIONS */}
        <section className="band lime" id="immersions">
          <div className="kavi top" aria-hidden="true" />
          <div className="wrap">
            <Reveal>
              <p className="eyebrow">The immersions</p>
              <h2 className="narrow">We decide everything. You only have to arrive.</h2>
              <p className="lede">One spine through India, cut to the length you need. A private jet between regions and a helicopter within them, never more than about an hour by road. Planned to the minute, felt as unhurried.</p>
            </Reveal>
            <div className="formats">
              {FORMATS.map(([n, t, v], i) => (
                <Reveal key={n} delay={i * 0.07} className="format">
                  <span className="fnum">{n}</span>
                  <div><h3>{t}</h3><p>{v}</p></div>
                </Reveal>
              ))}
            </div>
            <Track />
            <Reveal className="summer">
              <div>
                <p className="eyebrow">Spirit has no season</p>
                <h3 className="h3big">The south and the Ganga run every month. From April, the mountains open too.</h3>
              </div>
              <ul>
                <li><b>Garhwal</b> Kedarnath and Badrinath by private helicopter, back to the river by evening. April to June, September to October.</li>
                <li><b>Kumaon</b> Kainchi Dham, Kasar Devi, Babaji’s cave above Kukuchina. March to June, September to November.</li>
                <li><b>Ladakh</b> Monasteries in thin, clear air, above the monsoon. July and August.</li>
              </ul>
            </Reveal>
          </div>
        </section>

        {/* PLACES */}
        <section className="band ash" id="places">
          <div className="wrap">
            <Reveal>
              <p className="eyebrow">The places</p>
              <h2 className="narrow">Where the silence is so old it has weight.</h2>
            </Reveal>
            <div className="places">
              {PLACES.map(([k, name, sub, what, how], i) => (
                <Reveal key={name} delay={(i % 3) * 0.08} className="place">
                  <Niche kind={k} />
                  <h3>{name}</h3>
                  <p className="place-sub">{sub}</p>
                  <p>{what}</p>
                  <p className="place-how">{how}</p>
                </Reveal>
              ))}
            </div>
            <p className="note">The arched frames will hold the founder’s own photographs of each place.</p>
          </div>
        </section>

        {/* A DAY */}
        <section className="band red day-band">
          <div className="wrap split">
            <Reveal className="col-l sticky">
              <p className="eyebrow light">A day</p>
              <h2>Planned to the minute. Felt as unhurried.</h2>
              <p className="lede">Every session is offered, never required. If you want to sleep through the four o’clock walk, the walk waits for you.</p>
            </Reveal>
            <ol className="hours col-r">
              {HOURS.map(([t, h, v], i) => (
                <Reveal as="li" key={t} delay={i * 0.05}>
                  <span className="hour">{t}</span>
                  <div><h3>{h}</h3><p>{v}</p></div>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        {/* PRACTICES */}
        <section className="band lime" id="practices">
          <div className="wrap">
            <Reveal>
              <p className="eyebrow">Practices and teachers</p>
              <h2 className="narrow">A palette, not a menu.</h2>
              <p className="lede">The conversation tells us which few are yours. Each is offered as an experience, never as a belief. The teachers are people who have spent their lives on this; many take no money and want nothing. They are told a guest is coming, never who.</p>
            </Reveal>
            <div className="practices">
              {PRACTICES.map(([a, b, c], i) => (
                <Reveal key={a} delay={(i % 4) * 0.04} className="prac">
                  <h3>{a}</h3><p>{b}</p><p className="for">For the one who {c}.</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* CARE */}
        <section className="band ash" id="care">
          <Kolam id="kolam" />
          <div className="wrap">
            <Reveal>
              <p className="eyebrow">The care</p>
              <h2 className="narrow">Every detail of the world handled, so you can finally put it down.</h2>
            </Reveal>
            <div className="care">
              {CARE.map(([k, v], i) => (
                <Reveal key={k} delay={(i % 4) * 0.06} className="care-i">
                  <h3>{k}</h3><p>{v}</p>
                </Reveal>
              ))}
            </div>
            <Reveal className="made">
              <div className="made-l">
                <p className="eyebrow">Made for you</p>
                <h3 className="h3big">Nothing generic. Everything can be carried home.</h3>
              </div>
              <ul className="made-r">
                <li><b>Before</b> A jyotishi reads your chart and it shapes the design. Clothes made to measure, your name stitched inside the collar. A handwritten letter.</li>
                <li><b>Each morning</b> A small card by the bed: a line, a question, a thought for the day.</li>
                <li><b>Along the way</b> A mala and a stone chosen from your chart. A hand-bound diary no one else will read. Sacred ash from Arunachala. Ganga water in copper.</li>
                <li><b>After</b> The Record, the Map of where to go next, and two calls. Nothing else unless you reach out.</li>
              </ul>
            </Reveal>
          </div>
        </section>

        {/* FOUNDER */}
        <section className="band lime" id="founder">
          <div className="wrap split founder">
            <Reveal className="col-l">
              <div className="portrait">
                <Kolam id="kolam-gold" />
                <span className="portrait-deva" lang="sa">अहम्</span>
              </div>
              <p className="note dark">Portrait to come.</p>
            </Reveal>
            <div className="col-r">
              <Reveal>
                <p className="eyebrow">The founder</p>
                <h2>Twenty years of searching, handed to one person at a time.</h2>
                <p className="lede">For twenty years she worked corporate jobs, sixteen hours a day, and every hour left over went into this. No marriage, no children. She travelled the world meeting teachers and sitting in places people call holy. Most are in no guidebook. Some take no visitors. Some take no money. She walks every journey with you.</p>
              </Reveal>
              <div className="qa">
                {QA.map(([q, a], i) => (
                  <Reveal key={q} delay={i * 0.06} className="qa-i">
                    <h3>{q}</h3><p>“{a}”</p>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* INVITATION */}
        <section className="band red" id="invitation">
          <div className="wrap">
            <Reveal className="center">
              <p className="eyebrow light">The invitation</p>
              <h2 className="huge">Not everyone is invited.</h2>
              <p className="lede c">These are the most sacred places in India, and the teachers are not attractions. So the guest is chosen, not sold to. Paying is not enough.</p>
            </Reveal>
            <ol className="steps">
              {STEPS.map(([k, v], i) => (
                <Reveal as="li" key={k} delay={(i % 4) * 0.06}>
                  <span className="dnum">{dn(i + 1)}</span><h3>{k}</h3><p>{v}</p>
                </Reveal>
              ))}
            </ol>
            <Reveal className="refuse">
              <h3>Who we do not invite</h3>
              <p>Anyone with a psychiatric condition or in acute crisis, anyone battling addiction, anyone seeking enlightenment, miracles or guaranteed results, or anyone who wants to be seen doing this.</p>
            </Reveal>
          </div>
        </section>

        {/* FAQ + CONTACT */}
        <section className="band ash" id="questions">
          <div className="wrap split">
            <Reveal className="col-l">
              <p className="eyebrow">Questions</p>
              <h2>What people ask first.</h2>
              <div className="faq">
                {FAQ.map(([q, a]) => (
                  <details key={q}><summary>{q}<span aria-hidden="true">+</span></summary><p>{a}</p></details>
                ))}
              </div>
            </Reveal>
            <Reveal className="col-r contact">
              <div className="contact-card">
                <Yantra size={220} opacity={0.35} />
                <h3>If you were sent here, you know how to reach us.</h3>
                <p>Write to the founder directly, or ask the person who sent you to make the introduction. Every note is read by her, personally.</p>
                <a className="btn gold" href="mailto:invite@oneaham.com">Write to the founder</a>
                <p className="addr">invite@oneaham.com</p>
                <p className="note">Placeholder address until the domain is live.</p>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="close">
          <Kolam id="kolam" />
          <Reveal className="center">
            <span className="bindu big" aria-hidden="true" />
            <p className="close-1">No one will know you came.<br />No one will know you left.</p>
          </Reveal>
        </section>
      </main>
      <footer className="foot">
        <div className="kavi" aria-hidden="true" />
        <div className="wrap foot-in">
          <div>
            <p className="word">One Aham <span className="deva" lang="sa">अहम्</span></p>
            <p className="foot-txt">Private immersions in the sacred lands of India. Twelve guests a year, by invitation only. Aham is Sanskrit for “I”.</p>
          </div>
          <nav aria-label="Footer" className="foot-nav">
            {NAV.map(([id, l]) => <a key={id} href={`#${id}`}>{l}</a>)}
            <a href="#invitation">Invitation</a>
          </nav>
        </div>
      </footer>
    </>
  )
}
