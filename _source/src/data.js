


export const CEREMONIES = [
  ['सङ्कल्प', 'Sankalpa', 'The intention', 'On the first evening a priest sits with you and you name, privately, what you have come for. It is said once and then held for the whole journey.'],
  ['हवन', 'Havan', 'The fire offering', 'A fire lit by a Vedic priest for you alone, on a quiet ghat at dawn. Into it goes whatever you came to let go.'],
  ['अभिषेक', 'Abhishekam', 'The anointing', 'Milk, honey and water poured over the lingam at Arunachaleswarar in the first ritual of the day, with you standing close.'],
  ['रुद्राभिषेक', 'Rudrabhishek', 'The chanting of the Rudram', 'At Kashi Vishwanath, eleven priests chanting the Rudram together. One of the oldest hymns still sung, sung for you.'],
  ['नवग्रह पूजा', 'Navagraha puja', 'The nine planets', 'A puja shaped by your birth chart, after the jyotishi has read it, for the forces the chart says are pressing on you.'],
  ['दीपदान', 'Deepadaan', 'The lamps', 'At dusk, small leaf boats with a flame in each, set on the Ganga by your own hand, one for each person you are carrying.'],
  ['गङ्गा स्नान', 'Ganga snana', 'Entering the river', 'For those who want it, at dawn, with a priest on the bank: the cold of the Ganga, and the feeling of beginning again.'],
  ['श्राद्ध', 'Shraddha', 'Rites for the dead', 'At Kashi, where it is right, rites for a parent or someone you have lost, performed by a family of priests who have done this for generations.'],
]

export const PRIVACY = [
  ['A codename', 'You travel under a name known only to the founder and your protection officer. Hotels, pilots and drivers never see yours.'],
  ['Close protection', 'A senior officer in plain clothes, always a few steps behind; a second for a party of three or four. Routes and timings are never shared in advance.'],
  ['Signed silence', 'Everyone who serves you signs a confidentiality agreement before you arrive. Teachers are told a guest is coming, never who.'],
  ['No cameras', 'No photographs of you, anywhere, unless you ask for the Record. Nothing is ever posted.'],
  ['Quiet hours', 'Temples, caves and ashrams are visited at the hours they are emptiest, and the crowded days are left out of the calendar altogether.'],
  ['The whole house', 'Wherever possible the residence is taken entirely, so the only people near you are there for you.'],
]

export const PEOPLE = [
  ['The founder', 'With you from the aircraft door to the aircraft door, near and silent unless you ask.'],
  ['Your teachers', 'The finest in each place, met in person by the founder first. They come to you.'],
  ['Protection', 'A close protection officer throughout; a second for three or four guests.'],
  ['The house', 'A butler, housekeeping and a private chef who cooks for you alone.'],
  ['A physician', 'Your confidential health notes read before you come, and a doctor on call.'],
]

export const ARC = [['आगमन', 'Arrive'], ['आरम्भ', 'Open'], ['गहनता', 'Deepen'], ['मौन', 'Silence'], ['समर्पण', 'Offer']]

export const JOURNEYS = [
  {
    id: 'arunachala', name: 'The Hill of Fire', place: 'Arunachala, Tamil Nadu', deva: 'अरुणाचल', nights: 5, img: 'img/arunachala.webp',
    line: 'Five nights at the foot of Arunachala, the hill where Ramana Maharshi asked one question: Who am I? A last night in the Mother’s city by the sea.',
    base: ['A private estate facing the hill', 'There is no fine hotel at Tiruvannamalai, so we make one: a walled house with an open view of Arunachala, taken whole, with our own butler, chef, linens and team. The fifth night is at La Villa in Pondicherry, all six suites, a private house in the French quarter.'],
    facts: [['Duration', 'Five nights'], ['Base', 'Tiruvannamalai; one night in Pondicherry'], ['Arrive', 'Chennai, by private aircraft'], ['Depart', 'Chennai'], ['Season', 'All year; best from October to March'], ['Party', 'One to four guests']],
    rites: ['सङ्कल्प', 'अभिषेक', 'नवग्रह पूजा'],
    access: ['The special abhishekam at Arunachaleswarar at 6:30 in the morning, arranged for you', 'Ramana’s caves as they open, before the day’s climbers', 'A private satsang with a teacher in the Ramana line', 'The Matrimandir’s inner chamber, booked a week ahead on a day it is open', 'Full-moon dates avoided, when hundreds of thousands walk the hill'],
    days: [
      ['आगमन', 'Arrival', 'The first sight of the hill', ['Met at the aircraft door in Chennai and taken straight to a private helicopter. Forty-five minutes later Arunachala rises out of the plain, and you see it from the air before you see anything else.', 'Nothing is scheduled. The house, the garden, the pool, the hill in the window.', 'Sankalpa: a priest sits with you in the garden and you name, privately, what you have come for. Dinner under the hill. Sound to sleep.'], 'The estate'],
      ['प्रश्न', 'The question', 'Who am I?', ['At four, the walk around Arunachala on the old pilgrim road, about fourteen kilometres, barefoot if you wish. The founder walks beside you and speaks only if asked. A car follows out of sight for anyone who wants to stop.', 'Breakfast, then sleep. In the afternoon a traditional jyotishi reads your birth chart, as a mirror rather than a prophecy.', 'Ramanasramam at dusk: the old hall where he sat for decades, the samadhi, the evening chanting. Somerset Maugham sat in this hall in 1938 and wrote Ramana into The Razor’s Edge.'], 'The estate'],
      ['गुहा', 'The cave', 'Where he sat for seventeen years', ['At 6:30, the special abhishekam at Arunachaleswarar, the first great ritual of the temple’s day, with you standing close. Then up the hill to Virupaksha cave, where Ramana lived in silence from 1899 to 1916, and on to Skandashram. Sit as long as you want.', 'A Navagraha puja shaped by your chart, at the house. Bodywork. The diary.', 'A private satsang with a teacher in the Ramana line. Questions, or simply silence.'], 'The estate'],
      ['मौन', 'Silence', 'A day without words', ['Mauna: no sessions, no conversation, no phone. Meals are left at your door. The garden and the hill are yours.', 'Nothing at all.', 'At dusk a small fire is lit in the garden and the silence is broken gently, with whatever you want to say.'], 'The estate'],
      ['समर्पण', 'Offering', 'The Mother’s city, and the sea', ['Away at dawn for Auroville, two hours by car. At 9:35, half an hour of concentration in the Matrimandir’s inner chamber: white marble, a single beam of sunlight, a crystal at the centre.', 'The Samadhi of Sri Aurobindo and the Mother in Pondicherry, flowers on white marble under the old tree.', 'A long dinner by the sea. The closing conversation with the founder, and the Map of where to go next.'], 'La Villa, Pondicherry, taken whole'],
      ['प्रस्थान', 'Departure', 'Home', ['Breakfast in the garden. Forty minutes by helicopter to the aircraft in Chennai.', '', ''], ''],
    ],
  },
  {
    id: 'ganga', name: 'The River', place: 'Rishikesh, Uttarakhand', deva: 'गङ्गा', nights: 5, img: 'img/rishikesh-river.webp',
    line: 'Five nights where the Ganga leaves the mountains: fire at dawn, the cave of the sage Vasishtha, a night in the forest, sunrise over the snow.',
    base: ['Ananda in the Himalayas', 'A maharaja’s estate above the Ganga valley, in sal forest. Your villa has its own heated pool, sauna and butler; the founder stays close by. Its helipad is five minutes away, so you arrive without a road at all. One night is spent in a private forest camp in the Neelkanth valley.'],
    facts: [['Duration', 'Five nights'], ['Base', 'Ananda in the Himalayas; one night in the forest'], ['Arrive', 'Delhi, then about an hour by private helicopter'], ['Depart', 'Delhi'], ['Season', 'October to June'], ['Party', 'One to four guests']],
    rites: ['हवन', 'दीपदान', 'गङ्गा स्नान'],
    access: ['A private havan on an empty ghat at dawn, with a Vedic priest for you alone', 'An hour in Vasishtha’s cave arranged with the ashram that keeps it, at an hour when it is quiet', 'The Ganga aarti from seats close to the water, arranged in advance', 'A forest camp on licensed private land, with no one else in the valley', 'A morning with a scholar of the Gita at your villa', 'The Beatles Ashram, Chaurasi Kutia, walked privately in the early morning'],
    days: [
      ['आगमन', 'Arrival', 'The river at dusk', ['Met at the aircraft door in Delhi. A private helicopter to Ananda’s helipad, about an hour, then five minutes by car.', 'The villa, the pool, the valley below.', 'The Ganga aarti, seated close to the water: fire, bells, chanting. Then Deepadaan: lamps set on the current by your own hand. Dinner on the bank, in quiet.'], 'Ananda, private pool villa'],
      ['अग्नि', 'Fire', 'Something given to the fire', ['Havan at dawn on an empty ghat. A Vedic priest lights the fire for you alone, and you offer to it what you came to let go.', 'Vasishtha’s cave, twenty-five kilometres upriver: a long dark cave with a lingam at the end, where the sage is said to have meditated. An hour inside, then the white sand below it.', 'Satsang with a Vedanta teacher at the villa.'], 'Ananda'],
      ['वन', 'Forest', 'Into the Neelkanth valley', ['Chanting by a stream. Then the walk to Jhilmil Gufa, where Gorakhnath meditated, about an hour through the forest. Chant Om inside; the cave answers.', 'Lunch cooked over fire by the camp chef.', 'A private camp on licensed land. A fire, a sound session under the trees, a sky with no light in it.'], 'Private forest camp'],
      ['मौन', 'Silence', 'A day by the water', ['Ganga snana at dawn for those who want it, with a priest on the bank. Then mauna: a full day without words.', 'In the late afternoon, a silent walk through Chaurasi Kutia, the ashram in the forest where the Beatles came to learn meditation in 1968 and wrote most of the White Album. The meditation domes still stand among the trees.', 'Silence broken over dinner, if you wish.'], 'Ananda'],
      ['समर्पण', 'Offering', 'Sunrise over the snow', ['An hour’s drive before dawn to Kunjapuri, a Shakti Peetha at 1,676 metres. Three hundred steps, then the sun coming up behind Chaukhamba, Bandarpunch and Swargarohini.', 'A morning with a scholar of the Gita or the Upanishads, at the villa.', 'The closing conversation with the founder, and the Map.'], 'Ananda'],
      ['प्रस्थान', 'Departure', 'Home', ['Yoga at dawn on the terrace. The helicopter to Delhi.', '', ''], ''],
    ],
  },
  {
    id: 'kumaon', name: 'The Saints of Kumaon', place: 'Kumaon, Uttarakhand', deva: 'कुमाऊँ', nights: 5, img: 'img/kainchi.webp', season: true,
    line: 'Five nights in the Kumaon hills: Neem Karoli Baba’s ashram at Kainchi, the ridge at Kasar Devi, and the cave above Dunagiri where Kriya Yoga was given.',
    base: ['Two hillside houses', 'Three nights in a private house on the ridge near Almora, then two in the Dunagiri hills for Babaji’s cave, each taken whole and staffed by our own team. One move, about two hours through the pines.'],
    facts: [['Duration', 'Five nights'], ['Bases', 'Near Almora, then Dunagiri'], ['Arrive', 'Pantnagar, by private aircraft'], ['Depart', 'Pantnagar'], ['Season', 'March to June, September to November; never on 15 June'], ['Party', 'One to four guests']],
    rites: ['सङ्कल्प', 'रुद्राभिषेक', 'दीपदान'],
    access: ['Kainchi Dham early on a weekday, before the crowds, and never on 15 June, when more than a hundred thousand come', 'A Rudrabhishek at Jageshwar, among more than a hundred stone temples in a deodar forest', 'Satsang at the Yogoda Satsanga ashram at Dwarahat', 'Babaji’s cave on foot, with a pony or a carried chair if you prefer'],
    days: [
      ['आगमन', 'Arrival', 'Neem Karoli Baba', ['Met at the aircraft door at Pantnagar. The road into the hills passes Kainchi Dham, Neem Karoli Baba’s ashram, which we reach in the quiet of the morning. Steve Jobs came here in 1974, looking for him. Years later he told a young Mark Zuckerberg to make the same journey, and he did, in Facebook’s early years.', 'On up the Almora road to the house on the ridge.', 'Sankalpa with a priest. Dinner facing the snow line.'], 'The house near Almora'],
      ['मौन', 'The ridge', 'Kasar Devi', ['Kasar Devi at dawn. Swami Vivekananda meditated on this ridge in the 1890s; in the sixties Bob Dylan, Timothy Leary and the seekers of the hippie trail followed. Then mauna for the rest of the day.', 'Nothing.', 'Silence broken over dinner.'], 'The house near Almora'],
      ['अभिषेक', 'Jageshwar', 'A valley of temples', ['Jageshwar, about an hour away: more than a hundred stone temples from the seventh to the fourteenth century, in deodar forest by a stream. A Rudrabhishek in the oldest of them.', 'A slow walk among the temples with a priest who knows them.', 'Kirtan at the house.'], 'The house near Almora'],
      ['गुहा', 'The cave', 'Where Kriya Yoga was given', ['Over the hills to Dunagiri. From Kukuchina, the walk to Mahavatar Babaji’s cave, where Lahiri Mahasaya was initiated into Kriya Yoga in 1861: about forty-five minutes uphill through the forest. This is the cave in Autobiography of a Yogi, the one book Steve Jobs had given to every guest at his memorial. Sit inside.', 'Rest at the house.', 'Deepadaan, lamps for those you carry, then a fire.'], 'The house at Dunagiri'],
      ['समर्पण', 'Offering', 'The ashram', ['Meditation with the Yogoda Satsanga ashram at Dwarahat.', 'The closing conversation with the founder, and the Map.', 'A last dinner facing the peaks.'], 'The house at Dunagiri'],
      ['प्रस्थान', 'Departure', 'Home', ['Breakfast, then down to Pantnagar and the aircraft.', '', ''], ''],
    ],
  },
  {
    id: 'fire-and-water', name: 'Fire and Water', place: 'Rishikesh and Arunachala', deva: 'अग्नि जल', nights: 10, img: 'img/ganga-bath.webp', wide: true,
    line: 'Ten nights, two places, one move. Five at the Ganga in the north, five at the hill of fire in the south.',
    base: ['Two houses, one move', 'Ananda in the Himalayas for the river, then the private estate facing Arunachala. One private flight between them, and nothing else.'],
    facts: [['Duration', 'Ten nights'], ['Bases', 'Rishikesh, then Tiruvannamalai'], ['Arrive', 'Delhi'], ['Depart', 'Chennai'], ['Season', 'October to March'], ['Party', 'One to four guests']],
    rites: ['सङ्कल्प', 'हवन', 'दीपदान', 'अभिषेक', 'नवग्रह पूजा'],
    access: ['Everything in The River and The Hill of Fire', 'A single private flight from the Himalaya to the south, with no stop'],
    chapters: [
      ['The River', 'गङ्गा', 'Five nights', 'Ananda in the Himalayas', 'Sankalpa and the aarti on the first evening. A private havan at dawn, Vasishtha’s cave, a night in the Neelkanth forest, a day of silence by the water, sunrise over the snow at Kunjapuri.'],
      ['The Hill of Fire', 'अरुणाचल', 'Five nights', 'A private estate facing Arunachala', 'The walk around the hill at four in the morning, the abhishekam at dawn, Ramana’s caves, satsang in his line, a day of mauna, and a last morning in the Mother’s city.'],
    ],
  },
  {
    id: 'dhams', name: 'The High Shrines', place: 'Char Dham, Garhwal Himalaya', deva: 'चार धाम', nights: 5, img: 'img/dhams.webp', wide: true, season: true,
    line: 'Five nights and four shrines at the source of the Ganga: Yamunotri, Gangotri, Kedarnath and Badrinath, by private helicopter, with a spare day kept for the mountain weather.',
    base: ['Ananda in the Himalayas, and one night in the Harsil valley', 'Your villa at Ananda, with its own pool and butler, is the base: its helipad is five minutes away, so every shrine is a flight, not a ten-day road. One night is spent in the Harsil valley between Yamunotri and Gangotri, in a private lodge taken whole.'],
    facts: [['Duration', 'Five nights'], ['Base', 'Ananda in the Himalayas; one night in Harsil'], ['Arrive', 'Delhi, then about an hour by private helicopter'], ['Depart', 'Delhi'], ['Season', 'May to June, and mid-September to October, while the shrines are open'], ['Party', 'One to four guests']],
    rites: ['सङ्कल्प', 'रुद्राभिषेक', 'गङ्गा पूजन', 'दीपदान'],
    access: ['A full private helicopter charter for the whole journey, never a shared shuttle', 'VIP darshan at Kedarnath and Badrinath, arranged through the temple committee', 'A Rudrabhishek at Kedarnath, booked through the temple committee', 'Mandatory Char Dham registration handled for you before you land', 'A spare day kept for weather, because the mountain decides when helicopters fly'],
    days: [
      ['आगमन', 'Arrival', 'The foothills', ['Met at the aircraft door in Delhi. A private helicopter to Ananda, about an hour.', 'The villa, the pool, the valley below.', 'Sankalpa with a priest: you name, privately, what you have come for. Dinner in quiet.'], 'Ananda, private pool villa'],
      ['यमुना', 'Yamunotri and Gangotri', 'The sources of two rivers', ['Away at first light by helicopter to Kharsali, below Yamunotri, the shrine of the goddess Yamuna. The last stretch on foot, by pony or in a carried chair.', 'On to the Harsil valley, and by car to Gangotri, the temple of the Ganga near her glacier source. A Ganga pujan on the bank.', 'Lamps on the river at dusk. Dinner in the apple valley.'], 'A private lodge in the Harsil valley'],
      ['केदार', 'Kedarnath', 'Shiva at 3,583 metres', ['By helicopter to Kedarnath, one of the twelve jyotirlingas, under the snow wall of the Kedar peaks. VIP darshan, then a Rudrabhishek in the temple.', 'Time to sit behind the temple, at the samadhi of Adi Shankaracharya.', 'Back to Ananda by evening, weather permitting.'], 'Ananda'],
      ['बद्री', 'Badrinath', 'Vishnu between two mountains', ['By helicopter to Badrinath on the Alaknanda. VIP darshan at the temple, and the hot springs of Tapt Kund below it.', 'Mana, the last village before Tibet, and the Vyas cave, where the Mahabharata is said to have been dictated.', 'Back to Ananda. Dinner by the fire.'], 'Ananda'],
      ['मौन', 'Silence', 'The spare day', ['Kept free for the mountain. If a flight was held back by weather, it flies today. If not, a full day of mauna in the villa and the forest.', 'Nothing at all.', 'The closing conversation with the founder, and the Map of where to go next.'], 'Ananda'],
      ['प्रस्थान', 'Departure', 'Home', ['Yoga at dawn on the terrace. The helicopter to Delhi.', '', ''], ''],
    ],
  },
  {
    id: 'pilgrimage', name: 'The Pilgrimage', place: 'India, north to south', deva: 'तीर्थयात्रा', nights: 18, img: 'img/aarti-priest.webp', wide: true, full: true,
    line: 'Eighteen nights, the whole of the trail: the river, the city of death, the hill of fire, the sea. Five or six days in each place, never fewer.',
    base: ['Four houses, three moves', 'Ananda in the Himalayas; Taj Nadesar Palace in Kashi, all ten suites; the private estate facing Arunachala; and a house by the sea. Between them, private aircraft. Within each, nothing more than about an hour by car.'],
    facts: [['Duration', 'Eighteen nights'], ['Bases', 'Rishikesh, Kashi, Tiruvannamalai, the coast'], ['Arrive', 'Delhi'], ['Depart', 'Chennai'], ['Season', 'October to March'], ['Party', 'One to four guests']],
    rites: ['सङ्कल्प', 'हवन', 'रुद्राभिषेक', 'श्राद्ध', 'अभिषेक', 'नवग्रह पूजा', 'दीपदान', 'गङ्गा स्नान'],
    access: ['Everything in each journey, at a slower pace', 'The Mangala aarti at Kashi Vishwanath at three in the morning', 'A Rudrabhishek at Kashi Vishwanath with eleven priests', 'Shraddha at Kashi, where it is right', 'Chidambaram at dawn, where Shiva dances as space'],
    chapters: [
      ['The River', 'गङ्गा', 'Six nights', 'Ananda in the Himalayas', 'Sankalpa on the first evening. Fire at dawn, the caves of the sages, the Neelkanth forest, Kunjapuri at sunrise, scripture, and two days of silence by the water.'],
      ['The City of Death', 'काशी', 'Four nights', 'Taj Nadesar Palace, taken whole', 'The ghats by boat at first light every morning. The Mangala aarti at Kashi Vishwanath at three in the morning, and a Rudrabhishek with eleven priests. The burning ground. Sarnath, where the Buddha first taught. Shraddha where it is right. The palace orchards to return to.'],
      ['The Hill of Fire', 'अरुणाचल', 'Six nights', 'A private estate facing Arunachala', 'The walk around the hill, the abhishekam at dawn, the caves, satsang in the Ramana line, a chart reading and Navagraha puja, and two days of mauna.'],
      ['The Sea', 'सागर', 'Two nights', 'A house by the sea', 'The Matrimandir and the Samadhi, Chidambaram at dawn, and two quiet days to let it all settle before you fly home.'],
    ],
  },
]

export const PLACES = [
  ['Arunachala', 'अरुणाचल', 'Arunachala, the red mountain', 'img/arunachala.webp', '1 / 1', 'The hill where Ramana Maharshi taught one question: Who am I? The 14 km walk around it at four in the morning, the caves where he sat, Ramanasramam at dusk. We stay in a private estate facing the hill, with our own team.', 'Somerset Maugham came in 1938 and wrote Ramana into The Razor’s Edge. Paul Brunton’s A Search in Secret India first brought the West here, in 1934.'],
  ['Kashi', 'काशी', 'Kashi, the city of light', 'img/kashi.webp', '4 / 5', 'The oldest living city, built on the bank of death. A boat past the burning ghats at dusk, the Ganga again at first light, and a palace in forty acres of orchards to return to.', 'Mark Twain came in 1896 and wrote that it was older than history, older than tradition, older even than legend.'],
  ['Rishikesh', 'ऋषिकेश', 'Rishikesha, lord of the senses', 'img/rishikesh-aarti.webp', '4 / 3', 'Where the Ganga leaves the mountains, still cold and green. The aarti at dusk, a private fire at dawn, Vasishtha’s cave upriver, and a night in a forest camp.', 'The Beatles came in 1968 to learn meditation, and wrote most of the White Album in an ashram in the forest above the river.'],
  ['Pondicherry and Auroville', 'पुदुच्चेरी', 'The Mother’s city', 'img/pondicherry.webp', '3 / 4', 'The Samadhi of Sri Aurobindo and the Mother, and the Matrimandir’s chamber of silence in Auroville. A small house in the French quarter, taken whole.', 'Henri Cartier-Bresson came in 1950 and made the last photographs of Sri Aurobindo. Auroville was founded in 1968 with earth carried from 124 nations.'],
  ['Kumaon', 'कुमाऊँ', 'The hills of the saints', 'img/kainchi.webp', '1 / 1', 'Neem Karoli Baba’s ashram at Kainchi, the ridge at Kasar Devi, Mahavatar Babaji’s cave above Dunagiri, and a valley of more than a hundred stone temples at Jageshwar. March to June and September to November.', 'Steve Jobs came to Kainchi in 1974. On his advice Mark Zuckerberg followed, in Facebook’s early years. Julia Roberts was drawn to Hinduism by a photograph of Neem Karoli Baba.'],
]

export const HOURS = [
  ['4:30', 'Bells', 'A small card by the bed with a line for the day.'],
  ['Dawn', 'A teacher comes to you', 'Breath, yoga or chanting for an hour, then the place before the crowds.'],
  ['Morning', 'Alone in the place', 'For as long as you want. The founder near, and silent.'],
  ['Midday', 'Nothing scheduled', 'Clean food cooked for you. Rest, the diary, bodywork.'],
  ['Dusk', 'Fire or silence', 'Aarti, satsang or the Samadhi hall.'],
  ['Night', 'Sound to sleep', 'Forty-five minutes, in your room or your tent.'],
]

export const INCLUDED = [
  ['plane', 'A private arrival', 'Met at the aircraft door and flown to your base. After that you stay put: nothing is more than about an hour away.'],
  ['house', 'The finest rooms', 'Palaces, pool villas and private estates, often taken whole. Where no fine hotel exists, we make one.'],
  ['lotus', 'Teachers who come to you', 'The best in each place, for an hour, wherever you are. Met in person by the founder first.'],
  ['shield', 'Close protection', 'One officer in plain clothes, always a few steps behind. A second for a party of three or four.'],
  ['bowl', 'A private table', 'Clean food, vegetarian or not, cooked by chefs placed in each region. No alcohol.'],
  ['pulse', 'A physician', 'A confidential questionnaire read before you come, and a doctor on call in every region.'],
  ['book', 'The Record', 'Your days kept in one private book or film, only if you ask. Every file is yours.'],
  ['compass', 'The Map', 'A written guide to where to go next: the paths, the teachers, the doors.'],
]

export const PRACTICES = [
  ['Satsang', 'Sitting with a teacher'], ['Self-inquiry', '“Who am I?”, at Arunachala'], ['Parikrama', 'Walking around a sacred hill'],
  ['Cave sitting', 'Where others sat for centuries'], ['Mauna', 'A full day of silence'], ['Aarti', 'Devotion through fire and sound'],
  ['Havan', 'A fire ritual for endings'], ['Ganga snana', 'Entering the holy river'], ['Seva', 'Anonymous service at an ashram'],
  ['Shraddha', 'Rites for the dead at Kashi'], ['Svadhyaya', 'The Gita and the Upanishads with a scholar'], ['Jyotisha', 'A birth chart read as a mirror'],
  ['Pranayama', 'Breath at dawn'], ['Nada', 'Sound, to sleep'],
]

export const STEPS = [
  ['Introduction', 'Always through someone who knows us. There is no public booking.'],
  ['Conversation', 'Two or three long conversations with the founder. Why now, what is missing, what you have tried.'],
  ['The offer', 'A private document: your route, your teachers, your dates, the price.'],
  ['The journey', 'Half on acceptance, the balance before you arrive. Then you only have to arrive.'],
]

export const FAQ = [
  ['What is a bespoke spiritual journey in India?', 'A pilgrimage designed entirely around one guest, or a couple or family of up to four: your places, your teachers, your practices and your pace, shaped by long confidential conversations with the founder before you fly. One Aham journeys travel by private jet and helicopter, stay in houses taken whole, and include private Vedic ceremonies and complete discretion.'],
  ['How is One Aham different from spiritual tour operators in India?', 'Spiritual tourism in India is built for groups: fixed itineraries, shared transport and the same crowds for everyone. One Aham is bespoke. Each journey is designed from scratch around one to four guests, after confidential conversations about what you are seeking, and comes with privacy, protection and a private jet whenever you want one.'],
  ['What is a private spiritual journey in India?', 'A journey built around one guest or a party of up to four, not a group: five nights or more in one of India\'s most sacred places, with living teachers who come to you, private Vedic ceremonies, a house taken whole and the founder beside you throughout. It is not a retreat course or a wellness resort.'],
  ['Do you travel by private jet?', 'Yes. Guests are met at the aircraft door in Delhi or Chennai, and private aircraft and helicopters replace long road journeys between sacred places. Within each place, everything is about an hour away or less.'],
  ['Can you take me to Char Dham by private helicopter?', 'Yes. The High Shrines is five nights by private helicopter to Yamunotri, Gangotri, Kedarnath and Badrinath, from a villa at Ananda in the Himalayas, with VIP darshan, a Rudrabhishek at Kedarnath and a spare day for the mountain weather. It runs from May to June and mid-September to October, while the shrines are open.'],
  ['Which famous seekers went to these places?', 'Somerset Maugham met Ramana Maharshi at Arunachala in 1938. The Beatles wrote most of the White Album in Rishikesh in 1968. Steve Jobs went to the Kumaon hills in 1974, and Mark Zuckerberg later visited Kainchi Dham on his advice. None of them travelled with us; the places are still there.'],
  ['Who is the founder?', 'Mrinalini Singh. For twenty years she advised businesses while spending every free hour seeking teachers and sacred places in India and around the world. She accompanies every journey personally.'],
  ['Is it safe?', 'Safety is designed in, not added on. A trained close-protection officer is with you whenever you leave the house. Drivers, cooks and staff are our own and vetted. You move by private aircraft, helicopter or car, never public transport. Food is cooked by our own chef, water is filtered, and a physician is on call throughout, with medical evacuation arranged before you land. Crowded dates are avoided and every sacred site is visited at a quiet hour.'],

  ['Is it religious?', 'No. Nobody on a One Aham journey is told what to believe, read or do. Go to your church, your mosque, your temple. This is about the God you find in your own heart.'],
  ['Do I need any experience?', 'None. Most guests have never meditated. Every journey starts where you are.'],
  ['Can I bring someone?', 'Up to four people: you and people you know. Never a mixed group.'],
  ['How physical is it?', 'No more than about an hour of easy to moderate walking at a time, and no nights at altitude. Every session is offered, never required.'],
  ['How private is it?', 'You travel under a codename. Everyone who serves you signs a confidentiality agreement. Teachers are told a guest is coming, never who. There are no photographs unless you ask for them.'],
  ['When can I travel?', 'Arunachala all year, best from October to March. The Ganga from October to June. Kumaon from March to June and September to November. The longer journeys from October to March.'],
  ['Why so few places?', 'Because spirituality is not travelling from place to place. Each journey stays long enough in one sacred place for something to happen. The longer journeys move only once or twice.'],
  ['What does it cost?', 'The price is shared privately, in the offer, after the conversation.'],
]

