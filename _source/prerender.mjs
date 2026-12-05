import { JOURNEYS, PLACES, FAQ, CEREMONIES, PRIVACY } from './src/data.js'
import fs from 'fs'
const esc = s => String(s ?? '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
let h = `<div class="pre"><header><p>One Aham</p><h1>A date with the divine. Bespoke spiritual journeys in India.</h1><p>Five nights or more in one of India's most sacred places, with its living teachers, its ancient rites and its silence. For one to four guests, with the founder, Mrinalini Singh, beside you from arrival to departure. Twelve journeys a year, by invitation only. Complete privacy and close protection on every journey.</p></header><main>`
h += `<section><h2>The journeys</h2>`
for (const j of JOURNEYS) {
  h += `<article id="j-${j.id}"><h3>${esc(j.name)}: ${esc(j.place)}, ${j.nights} nights</h3><p>${esc(j.line)}</p><p>Where you stay: ${esc(j.base[0])}. ${esc(j.base[1])}</p><ul>${j.facts.map(([k,v])=>`<li>${esc(k)}: ${esc(v)}</li>`).join('')}</ul>`
  if (j.days) h += `<ol>${j.days.map(([d,t,title,[m,a,e],stay],i)=>`<li><h4>Day ${i+1}: ${esc(title)}</h4><p>${esc([m,a,e].filter(Boolean).join(' '))}</p></li>`).join('')}</ol>`
  if (j.chapters) h += `<ol>${j.chapters.map(([n,d,ni,b,t])=>`<li><h4>${esc(n)}, ${esc(ni)}, ${esc(b)}</h4><p>${esc(t)}</p></li>`).join('')}</ol>`
  h += `<p>Arranged privately: ${esc(j.access.join('; '))}.</p></article>`
}
h += `</section><section><h2>The places</h2>${PLACES.map(([n,d,tr,img,r,t,c])=>`<article><h3>${esc(n)}</h3><p>${esc(t)}</p><p>${esc(c)}</p></article>`).join('')}</section>`
h += `<section><h2>Private ceremonies</h2>${CEREMONIES.map(([d,n,g,t])=>`<p><strong>${esc(n)}</strong> (${esc(g)}): ${esc(t)}</p>`).join('')}</section>`
h += `<section><h2>Your privacy and safety</h2>${PRIVACY.map(([k,v])=>`<p><strong>${esc(k)}</strong>: ${esc(v)}</p>`).join('')}</section>`
h += `<section><h2>The founder</h2><p>Mrinalini Singh spent twenty years advising businesses while spending every free hour seeking teachers and sacred places across India and the world. One Aham is where she found her calling. She accompanies every journey personally.</p></section>`
h += `<section><h2>Journal</h2><p><a href="/journal/">Guides to India's sacred places</a>: <a href="/journal/is-india-safe-for-a-spiritual-journey/">Is India safe for a spiritual journey</a>, <a href="/journal/kainchi-dham-steve-jobs-neem-karoli-baba/">Kainchi Dham, Steve Jobs and Neem Karoli Baba</a>, <a href="/journal/arunachala-ramana-maharshi-guide/">Arunachala and Ramana Maharshi</a>, <a href="/journal/rishikesh-spiritual-guide-beyond-yoga-retreats/">Rishikesh in private</a>, <a href="/journal/best-ashrams-in-india-for-foreigners/">India's great ashrams</a>, <a href="/journal/private-luxury-spiritual-journeys-india/">Private-jet spiritual journeys</a>.</p><p>Journeys: ${JOURNEYS.map(j=>`<a href="/journeys/${j.id}/">${esc(j.name)}</a>`).join(', ')}.</p></section>`
h += `<section><h2>Questions</h2>${FAQ.map(([q,a])=>`<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join('')}</section></main></div>`
const faq = { '@context':'https://schema.org','@type':'FAQPage', mainEntity: FAQ.map(([q,a])=>({ '@type':'Question', name:q, acceptedAnswer:{ '@type':'Answer', text:a } })) }
const trips = { '@context':'https://schema.org','@graph': JOURNEYS.map(j=>({ '@type':'TouristTrip', name:`${j.name}: ${j.place}`, description:j.line, touristType:'Private spiritual travel, one to four guests', url:`https://oneaham.com/#${j.id}`, provider:{ '@type':'TravelAgency', name:'One Aham', url:'https://oneaham.com/' } })) }
let llms = `# One Aham\n\n> Private, invitation-only spiritual journeys in India for one to four guests, led personally by the founder, Mrinalini Singh. Five nights or more in one sacred place, with living teachers, private Vedic ceremonies, complete discretion and close protection. Twelve journeys a year.\n\n## Journeys\n`
for (const j of JOURNEYS) llms += `- ${j.name} (${j.place}, ${j.nights} nights): ${j.line}\n`
llms += `\n## Places\n` + PLACES.map(([n,,,,,t,c])=>`- ${n}: ${t} ${c}`).join('\n')
llms += `\n\n## Privacy and safety\n` + PRIVACY.map(([k,v])=>`- ${k}: ${v}`).join('\n')
llms += `\n\n## Questions\n` + FAQ.map(([q,a])=>`- ${q} ${a}`).join('\n')
llms += `\n\n## Contact\n- Request an invitation through the form at https://oneaham.com/\n`
fs.writeFileSync('/tmp/pre.html', h); fs.writeFileSync('/tmp/ld.html', `<script type="application/ld+json">${JSON.stringify(faq)}</script>\n<script type="application/ld+json">${JSON.stringify(trips)}</script>`); fs.writeFileSync(process.cwd()+'/public/llms.txt', llms)
console.log(h.length, llms.length)
