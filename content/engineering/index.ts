import type { Pack } from '../../src/model'
import { books } from './books.ts'
import { goals } from './goals.ts'
import { timeline } from './timeline.ts'
import { foundations } from './foundations.ts'
import { starters } from './starters.ts'
import { mechanics } from './mechanics.ts'
import { machines } from './machines.ts'
import { circuits } from './circuits.ts'
import { sensors } from './sensors.ts'
import { control } from './control.ts'
import { energy } from './energy.ts'
import { water } from './water.ts'
import { materials } from './materials.ts'
import { environment } from './environment.ts'
import { transport } from './transport.ts'
import { practice } from './practice.ts'
import { loads } from './loads.ts'
import { instruments } from './instruments.ts'
import { dynamics } from './dynamics.ts'
import { fieldwork } from './fieldwork.ts'
import { products } from './products.ts'

export default {
  books,
  lessons: [
    ...foundations,
    ...starters,
    ...mechanics,
    ...machines,
    ...circuits,
    ...sensors,
    ...control,
    ...energy,
    ...water,
    ...materials,
    ...environment,
    ...transport,
    ...practice,
    ...loads,
    ...instruments,
    ...dynamics,
    ...fieldwork,
    ...products,
  ],
  goals,
  timeline,
} satisfies Pack
