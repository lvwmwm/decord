// Module ID: 21454
// Function ID: 21455
// Name: PseudoGuildRegistry
// Dependencies: [21455, 21456, 5270, 2]
// Exports: initPseudoGuildLookup

// Module 21454 (PseudoGuildRegistry)
import PseudoGuildLookup from "PseudoGuildLookup" /* 5270 */;
import FavoritesPseudoGuild from "FavoritesPseudoGuild" /* 21455 */;
import CapGuildDescriptor from "CapGuildDescriptor" /* 21456 */;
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
