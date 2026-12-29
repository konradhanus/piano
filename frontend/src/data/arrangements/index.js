import { registerArrangementPack } from '../arrangementEngine.js';
import pack00 from './carols/pack1.js';
import pack01 from './carols/pack2.js';
import pack02 from './carols/pack3.js';
import pack03 from './classical/bachPreludeC.js';
import pack04 from './classical/brahmsLullaby.js';
import pack05 from './classical/chopinWaltzAm.js';
import pack06 from './classical/furElise.js';
import pack07 from './classical/gymnopedie1.js';
import pack08 from './classical/jezioroLabedzie.js';
import pack09 from './classical/kanonPachelbela.js';
import pack10 from './classical/marszTurecki.js';
import pack11 from './classical/menuetGBach.js';
import pack12 from './classical/moonlightSonata.js';
import pack13 from './classical/odaDoRadosci.js';
import pack14 from './classical/theEntertainer.js';
import pack15 from './classical/twinkleMozart.js';
import pack16 from './polishClassic/pack01.js';
import pack17 from './polishClassic/pack02.js';
import pack18 from './polishClassic/pack03.js';
import pack19 from './polishClassic/pack04.js';
import pack20 from './polishClassic/pack05.js';
import pack21 from './polishClassic/pack06.js';
import pack22 from './polishClassic/pack07.js';
import pack23 from './polishClassic/pack08.js';
import pack24 from './polishClassic/pack09.js';
import pack25 from './polishClassic/pack10.js';
import pack26 from './polishClassic/pack11.js';
import pack27 from './polishClassic/pack12.js';
import pack28 from './polishClassic/pack13.js';
import pack29 from './polishClassic/pack14.js';
import pack30 from './polishClassic/pack15.js';
import pack31 from './polishClassic/pack16.js';
import pack32 from './polishModern/pack01.js';
import pack33 from './polishModern/pack02.js';
import pack34 from './polishModern/pack03.js';
import pack35 from './polishModern/pack04.js';
import pack36 from './polishModern/pack05.js';
import pack37 from './polishModern/pack06.js';
import pack38 from './polishModern/pack07.js';
import pack39 from './polishModern/pack08.js';
import pack40 from './polishModern/pack09.js';
import pack41 from './polishModern/pack10.js';
import pack42 from './polishModern/pack11.js';
import pack43 from './polishModern/pack12.js';
import pack44 from './polishModern/pack13.js';
import pack45 from './polishModern/pack14.js';
import pack46 from './polishModern/pack15.js';
import pack47 from './polishModern/pack16.js';
import pack48 from './polishModern/pack17.js';
import pack49 from './polishModern/pack18.js';
import pack50 from './traditional/pack1.js';
import pack51 from './traditional/pack2.js';
import pack52 from './traditional/pack3.js';
import pack53 from './world/pack1.js';
import pack54 from './world/pack2.js';
import pack55 from './world/pack3.js';
import pack56 from './world/pack4.js';
import pack57 from './world/pack5.js';
import pack58 from './world/pack6.js';
import pack59 from './world/pack7.js';
import pack60 from './world/pack8.js';
import pack61 from './world/enterSandman.js';

// Auto-generated registry of all bespoke full-length multi-tier song arrangement packs (62 packs).
const PACKS = [
  pack00,
  pack01,
  pack02,
  pack03,
  pack04,
  pack05,
  pack06,
  pack07,
  pack08,
  pack09,
  pack10,
  pack11,
  pack12,
  pack13,
  pack14,
  pack15,
  pack16,
  pack17,
  pack18,
  pack19,
  pack20,
  pack21,
  pack22,
  pack23,
  pack24,
  pack25,
  pack26,
  pack27,
  pack28,
  pack29,
  pack30,
  pack31,
  pack32,
  pack33,
  pack34,
  pack35,
  pack36,
  pack37,
  pack38,
  pack39,
  pack40,
  pack41,
  pack42,
  pack43,
  pack44,
  pack45,
  pack46,
  pack47,
  pack48,
  pack49,
  pack50,
  pack51,
  pack52,
  pack53,
  pack54,
  pack55,
  pack56,
  pack57,
  pack58,
  pack59,
  pack60,
  pack61,
];

let initialized = false;
export function registerAllArrangementPacks() {
  if (initialized) return;
  initialized = true;
  for (const pack of PACKS) {
    registerArrangementPack(pack);
  }
}

registerAllArrangementPacks();
