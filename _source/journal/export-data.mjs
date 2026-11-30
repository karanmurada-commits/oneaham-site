import * as d from '../src/data.js'
import fs from 'fs'
fs.writeFileSync(new URL('./data.json', import.meta.url), JSON.stringify({JOURNEYS:d.JOURNEYS,PLACES:d.PLACES,CEREMONIES:d.CEREMONIES,PRIVACY:d.PRIVACY,PEOPLE:d.PEOPLE,FAQ:d.FAQ}))
