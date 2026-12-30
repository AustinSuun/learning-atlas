import {labels as art} from './art'
import {labels as business} from './business'
import {labels as chinese} from './chinese'
import {labels as engineering} from './engineering'
import {labels as foreign} from './foreign'
import {labels as learning} from './learning'
import {labels as nature} from './nature'
import {labels as quant} from './quant'
import {labels as society} from './society'
import type {Point} from '../model'

export const labelGroups=[art,business,chinese,engineering,foreign,learning,nature,quant,society]
export const cardLabels:Record<string,string>=Object.assign({},...labelGroups)
export const cardTitle=(l:Point)=>cardLabels[l.id]??l.title
