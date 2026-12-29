// Module ID: 21498
// Function ID: 21499
// Name: PseudoGuildRegistry
// Dependencies: [21499, 21500, 5270, 2]
// Exports: initPseudoGuildLookup

// Module 21498 (PseudoGuildRegistry)
import PseudoGuildLookup from "PseudoGuildLookup" /* 5270 */;
import FavoritesPseudoGuild from "FavoritesPseudoGuild" /* 21499 */;
import CapGuildDescriptor from "CapGuildDescriptor" /* 21500 */;
import size from "module_2" /* 2 */;

function getPseudoGuildRegistry() {
  return closure_2;
}
const items = [FavoritesPseudoGuild.favoritesDescriptor, CapGuildDescriptor.capDescriptor];
let closure_2 = freeze(items);
const result = size.fileFinishedImporting("modules/pseudo_guilds/PseudoGuildRegistry.tsx");

export { getPseudoGuildRegistry };
export function initPseudoGuildLookup() {
  const obj = PseudoGuildLookup;
  obj.setPseudoGuildLoader(getPseudoGuildRegistry);
}
