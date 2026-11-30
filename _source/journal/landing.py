# High-intent landing pages at root URLs, one per search phrase. Same template as articles.
from articles2 import A, S

S['kv_official'] = ('Shri Kashi Vishwanath Temple Trust: pooja and darshan bookings', 'https://shrikashivishwanath.org/frontend/home/poojadetail/eVRmNDFsUEk2QUFQNnQ0cVlWWHQ5QT09')
S['kv_faq_pdf'] = ('Shri Kashi Vishwanath Temple: frequently asked questions', 'https://www.shrikashivishwanath.org/pdffile/FAQ_SHRI_KASHI_VISHWANTH_TEMPLE_2_0_pdf.pdf')
S['tc_kv'] = ('Thomas Cook: Kashi Vishwanath temple guide 2026', 'https://www.thomascook.in/blog/india-holidays/kashi-vishwanath-temple-timings-darshan-guide/')
S['phl'] = ('Pawan Hans: Do Dham helicopter charter', 'https://booking.pawanhans.co.in/Modules/Charter/PHL_DO_Dham_Package.pdf')
S['pt_cd'] = ('Char Dham by helicopter, 2026 season and helipads', 'https://www.pilgrimagetour.in/exclusive-chardham-yatra-by-helicopter')
S['cdt_ked'] = ('Kedarnath by helicopter and UCADA regulation', 'https://www.chardhamtour.in/kedarnath-yatra-by-helicopter.html')
S['bkt'] = ('Shri Badrinath-Kedarnath Temple Committee', 'https://badrinath-kedarnath.org/')

T = '2026-11-30'
L = [
A('private-jet-spiritual-tour-india', T, 'pilgrimage',
 'Private jet spiritual tour of India: the sacred places by private aircraft, helicopter and a house taken whole',
 'A private jet spiritual tour of India for one to four guests: Kashi, Rishikesh, the Kumaon saints and Arunachala by private aircraft and helicopter, with VIP darshan, private ceremonies, close protection and complete discretion.',
 ['A private jet tour turns India\'s far-apart sacred places into one unhurried journey: Varanasi, Rishikesh, Kainchi Dham and Arunachala without a single long road day.',
  'Each stop pairs a private aircraft or helicopter arrival with a house taken whole, VIP access at the great temples and private rites with traditional priests.',
  'Guests travel under a codename with a plain-clothes close-protection officer; everyone involved signs a confidentiality agreement.',
  'One Aham journeys are by invitation, for one to four guests, from about USD 100,000.'],
 [('What is a private jet spiritual tour of India?', [
   'It is a pilgrimage designed around a private aircraft. Instead of long drives and commercial flights, you fly directly between the airports nearest each sacred place, and take a helicopter where the last stretch would be a mountain road.',
   'The point is not speed. It is that every hour saved in transit is given back to the places themselves: the 3 am aarti in Kashi, a dawn havan on the Ganga, a morning at Kainchi Dham before the day\'s visitors arrive.']),
  ('The route by air', [
   'Varanasi for Kashi, the oldest living city on earth. Dehradun for Rishikesh and the Ganga. Pantnagar for Kainchi Dham, Kasar Devi and the Kumaon hills. Chennai, then a helicopter, for Arunachala and Ramana Maharshi\'s ashram at Tiruvannamalai. Pondicherry for Sri Aurobindo and the Matrimandir at Auroville.',
   'One Aham\'s longest journey, The Pilgrimage, runs eighteen nights from north to south and is built entirely on this pattern.']),
  ('Where you stay', [
   'There is no great hotel at most of India\'s sacred places, so we take the best house whole: a palace estate outside Varanasi, a riverside house above Rishikesh, a walled estate facing Arunachala. Your own chef, staff and physician on call, and no other guests.']),
  ('Access, privately', [
   'At the great temples, darshan and aarti are booked through each temple\'s official channels, so your time inside is calm. Beyond them, the rarest experiences are private rites performed for you alone, and quiet meetings with living teachers, which are never for sale.']),
  ('Privacy and protection', [
   'Charters are booked under a codename. Ground transfers are in vetted vehicles with trained drivers. A plain-clothes close-protection officer travels with you, and nothing is photographed or announced.'])],
 [('How much does a private jet spiritual tour of India cost?', 'One Aham journeys begin at about USD 100,000 for one to four guests, including private aircraft and helicopters, houses taken whole, close protection, ceremonies and teachers. The final figure depends on the route, season and aircraft.'),
  ('Which airports serve India\'s sacred places?', 'Varanasi for Kashi, Dehradun for Rishikesh, Pantnagar for the Kumaon hills and Kainchi Dham, Chennai for Arunachala by helicopter, and Pondicherry for Auroville.'),
  ('How long should a private spiritual tour of India be?', 'Five nights for a single place, ten for two, and eighteen for the full pilgrimage from the Himalaya to the south.')],
 ['state', 'kainchi_wiki', 'jobs_gift']),

A('vip-darshan-kashi-vishwanath', T, 'pilgrimage',
 'VIP darshan at Kashi Vishwanath: the Mangala aarti, Sugam darshan and a private Rudrabhishek, arranged for you',
 'How VIP darshan at Kashi Vishwanath works: the 3 am Mangala aarti, Sugam darshan, Rudrabhishek with eleven priests, the official booking rules, and how a private guest experiences Kashi without the crowds.',
 ['Kashi Vishwanath offers official paid access: Sugam darshan, ticketed aartis led by the 3 am Mangala aarti, and Rudrabhishek with one, five or eleven priests.',
  'Everything is booked through the Shri Kashi Vishwanath Temple Trust; aarti bookings cannot be cancelled, so dates are fixed early.',
  'A private guest pairs the temple with a palace estate outside the old city, a private boat at first light, and a guide who keeps the lanes moving.'],
 [('What does VIP darshan at Kashi Vishwanath mean?', [
   'Kashi Vishwanath is one of the twelve jyotirlingas of Shiva and the heart of Varanasi. General darshan is free. Alongside it, the Shri Kashi Vishwanath Temple Trust sells paid services that make a visit calmer: Sugam darshan, ticketed aartis and Rudrabhishek.',
   'Sugam darshan is the paid, queue-free option, booked in advance on the temple trust\'s website. It is not available during aarti times or on special days.']),
  ('The Mangala aarti at 3 am', [
   'The Mangala aarti is the first aarti of the day, held from 3 am to 4 am, and the one most worth waking for. General Mangala aarti bookings open each day at 11 am for the following 30 days, with entry through Gate No. 1, Dhundi Raj Ganesh.',
   'The temple\'s own FAQ is clear that a booked aarti cannot be cancelled, which is why a private journey fixes its Kashi dates early.']),
  ('A private Rudrabhishek', [
   'The Rudrabhishek, the bathing of the linga with chanting of the Rudram, can be booked through the temple with one, five or eleven shastris. For a One Aham guest, the eleven-priest Rudrabhishek is often the centre of the Kashi days.']),
  ('Kashi, privately', [
   'The rest of the experience is designed around the hours the crowds miss: the ghats from a private boat at first light, the evening aarti from the water, and a palace estate outside the old city to return to. Every booking at the temple is made through its official channels, never through touts.'])],
 [('Is there VIP darshan at Kashi Vishwanath?', 'Yes. The Shri Kashi Vishwanath Temple Trust offers paid Sugam darshan, ticketed aartis including the 3 am Mangala aarti, and Rudrabhishek with one, five or eleven priests, all booked on its official website.'),
  ('When does Mangala aarti booking open?', 'General Mangala aarti bookings open every day at 11 am for the next 30 days. The aarti runs from 3 am to 4 am.'),
  ('Can a Kashi Vishwanath aarti booking be cancelled?', 'No. According to the temple\'s own FAQ, a booked aarti cannot be cancelled.')],
 ['kv_official', 'kv_faq_pdf', 'tc_kv']),

A('private-helicopter-char-dham', T, 'dhams',
 'Char Dham by private helicopter: Kedarnath and Badrinath in a day, with VIP darshan and a private villa above Rishikesh',
 'How to do Char Dham by private helicopter: Yamunotri, Gangotri, Kedarnath and Badrinath from Dehradun, VIP darshan, the season, mandatory registration, and how a private guest travels in comfort and safety.',
 ['Char Dham is the Himalayan pilgrimage to Yamunotri, Gangotri, Kedarnath and Badrinath; by road it takes ten days or more, by helicopter as little as one.',
  'Charters leave from Sahastradhara helipad in Dehradun; Pawan Hans runs a same-day Kedarnath and Badrinath charter with VIP darshan at both temples.',
  'Registration on the official Char Dham portal is mandatory, and the shrines close for winter, so the season runs roughly from late April.',
  'One Aham\'s five-night journey, The High Shrines, pairs a full private charter with a villa at Ananda in the Himalayas, close protection and a guide at every helipad.'],
 [('What is Char Dham by helicopter?', [
   'The Char Dham, four abodes, are Yamunotri, Gangotri, Kedarnath and Badrinath, high in the Garhwal Himalaya. By road the circuit takes ten to twelve days and includes a long trek to Kedarnath. By helicopter, the full circuit takes about six days, and Kedarnath and Badrinath together can be done in a single day.']),
  ('A same-day charter to Kedarnath and Badrinath', [
   'Pawan Hans, India\'s state helicopter operator, publishes a same-day Do Dham charter from Dehradun to Kedarnath and Badrinath, flown in a Bell 407 or AS350 B3, with VIP darshan at Kedarnath in the morning and at Badrinath before midday.',
   'Helicopter fares to Kedarnath are regulated by UCADA, the Uttarakhand Civil Aviation Development Authority. Book only through official or long-established operators: the authorities have warned of fake helicopter booking scams aimed at Char Dham pilgrims.']),
  ('The season and the rules', [
   'The shrines close for the winter and reopen in spring. In 2026, Yamunotri and Gangotri opened on 19 April, Kedarnath on 22 April and Badrinath on 23 April. Registration on the official Char Dham portal is mandatory for every pilgrim. Mountain weather decides flying, so a private journey always keeps a spare day.']),
  ('The private way', [
   'A One Aham guest flies a full private charter rather than a shared shuttle, returns most evenings to a private villa at Ananda in the Himalayas, above Rishikesh, and is met at every helipad. A close-protection officer travels with you, and the darshan is arranged for the quietest hour the day allows.'])],
 [('Can you do Char Dham by private helicopter?', 'Yes. Private charters fly the full Char Dham circuit from Sahastradhara helipad in Dehradun in about six days, and Kedarnath and Badrinath can be done together in one day.'),
  ('Is VIP darshan included with a Char Dham helicopter charter?', 'Pawan Hans\'s same-day Do Dham charter includes VIP darshan at Kedarnath and Badrinath.'),
  ('When is the Char Dham season?', 'The shrines open in spring and close for winter. In 2026 Kedarnath opened on 22 April and Badrinath on 23 April. Registration on the official Char Dham portal is mandatory.')],
 ['phl', 'pt_cd', 'cdt_ked', 'bkt']),

A('celebrity-spiritual-retreat-india', T, 'kumaon',
 'The celebrity spiritual retreat in India: where Steve Jobs, the Beatles and Julia Roberts went, and how the famous travel there now, unseen',
 'A private spiritual retreat in India designed for celebrities and public figures: the places that drew Steve Jobs, Mark Zuckerberg, the Beatles, Julia Roberts and Will Smith, and how a high-profile guest goes today without being seen.',
 ['India has drawn the world\'s most famous seekers for a century: Somerset Maugham, the Beatles, Steve Jobs, Mark Zuckerberg, Julia Roberts and Will Smith.',
  'Most went publicly. Today the best known travel privately: a codename, private aircraft, a house taken whole and visits at the quietest hours.',
  'One Aham designs exactly this, for one to four guests, with confidentiality agreements for everyone involved.'],
 [('Who went before you', [
   'Somerset Maugham sat with Ramana Maharshi at Arunachala in 1938. The Beatles spent 1968 at Maharishi Mahesh Yogi\'s ashram in Rishikesh. Steve Jobs travelled to Kainchi Dham in 1974 looking for Neem Karoli Baba, and later sent Mark Zuckerberg there. Julia Roberts has said a picture of Neem Karoli Baba drew her to Hinduism. Will Smith travelled to India in 2018 and said it awakened a new understanding of himself.',
   'At his memorial, Steve Jobs had a copy of Autobiography of a Yogi given to every guest.']),
  ('Why the famous retreat to India', [
   'Because the places are real. These are living ashrams, temples and caves, not resorts, and the teachers in them have never been for sale. For people who are recognised everywhere else, the deepest luxury India offers is to be no one in particular for a few days.']),
  ('How a public figure goes now', [
   'Unseen. Arrival is by private aircraft to the nearest airfield, under a codename. The house is taken whole, with vetted staff. A plain-clothes close-protection officer is always near. Sacred places are visited at dawn or by quiet arrangement, and every person involved, from pilots to priests\' assistants, signs a confidentiality agreement. Nothing is photographed, and nothing is announced.']),
  ('Where to begin', [
   'Most guests begin in the Kumaon hills, at Kainchi Dham and Kasar Devi, where Jobs, Zuckerberg and generations of seekers went before them. One Aham\'s Saints of Kumaon journey is five nights, built around exactly these places.'])],
 [('Which celebrities have had spiritual experiences in India?', 'Among the best known: Somerset Maugham, the Beatles, Steve Jobs, Mark Zuckerberg, Julia Roberts and Will Smith.'),
  ('Can a celebrity visit India\'s ashrams without being recognised?', 'Largely, yes: by arriving privately, travelling under a codename with close protection, staying in a house taken whole and visiting at the quietest hours.'),
  ('Where did Steve Jobs go in India?', 'To Kainchi Dham, Neem Karoli Baba\'s ashram in the Kumaon hills of Uttarakhand, in 1974.')],
 ['maugham', 'beatles', 'jobs_gift', 'zuck', 'smith']),
]
for a in L: a['path'] = a['slug'] + '/'
