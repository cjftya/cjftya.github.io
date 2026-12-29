import {seating} from './seating.js'
import {roads} from './roads.js'
import {districts} from './districts.js'
import {perimeter} from './perimeter.js'
import {resort} from './resort.js'
import {snowGarden} from './snowGarden.js'
import {paths} from './paths.js'
import {sled} from './sled.js'
import {winterLights} from './winterLights.js'

// Keep build order stable: existing scenery consumes a seeded random stream.
const builders=[perimeter,paths,sled,winterLights,districts,roads,seating,snowGarden,resort]
export function buildAreas(kit){
  for(const build of builders)build(kit)
}
