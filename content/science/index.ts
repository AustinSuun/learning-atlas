import type { Pack } from '../../src/model'
import { books } from './books.ts'
import { observations, observationGoals } from './observations.ts'
import { motion } from './physics-motion.ts'
import { everyday } from './physics-everyday.ts'
import { models } from './physics-models.ts'
import { physicsBridges } from './physics-bridges.ts'
import { energy } from './physics-energy.ts'
import { light } from './physics-light.ts'
import { physicsGoals, physicsTimeline } from './physics-paths.ts'
import { physicsProjects } from './physics-projects.ts'
import { matter } from './chemistry-matter.ts'
import { chemistryBasics } from './chemistry-basics.ts'
import { chemicalModels } from './chemistry-models.ts'
import { chemistryBridges } from './chemistry-bridges.ts'
import { reactions } from './chemistry-reaction.ts'
import { organic } from './chemistry-organic.ts'
import { chemistryGoals, chemistryTimeline } from './chemistry-paths.ts'
import { chemistryProjects } from './chemistry-projects.ts'
import { life } from './biology-life.ts'
import { observeLife } from './biology-observe.ts'
import { human } from './biology-human.ts'
import { body } from './biology-body.ts'
import { ecology } from './biology-ecology.ts'
import { biologyModels } from './biology-models.ts'
import { biologyGoals, biologyTimeline } from './biology-paths.ts'
import { biologyProjects } from './biology-projects.ts'
import { sky } from './earth-sky.ts'
import { earthBridges } from './earth-bridges.ts'
import { space } from './earth-space.ts'
import { weather } from './earth-weather.ts'
import { air } from './earth-air.ts'
import { ground } from './earth-ground.ts'
import { regions } from './earth-regions.ts'
import { china } from './earth-china.ts'
import { earthHuman } from './earth-human.ts'
import { earthGoals, earthTimeline } from './earth-paths.ts'
import { earthProjects } from './earth-projects.ts'

export default {
  books,
  lessons: [
    ...motion, ...energy, ...light, ...everyday, ...models, ...physicsBridges,
    ...matter, ...chemistryBasics, ...reactions, ...organic, ...chemicalModels, ...chemistryBridges,
    ...life, ...observeLife, ...human, ...body, ...ecology, ...biologyModels,
    ...sky, ...space, ...weather, ...air, ...ground, ...regions, ...china, ...earthHuman, ...earthBridges,
    ...observations,
  ],
  goals: [...physicsGoals, ...physicsProjects, ...chemistryGoals, ...chemistryProjects, ...biologyGoals, ...biologyProjects, ...earthGoals, ...earthProjects, ...observationGoals],
  timeline: [...physicsTimeline, ...chemistryTimeline, ...biologyTimeline, ...earthTimeline],
} satisfies Pack
