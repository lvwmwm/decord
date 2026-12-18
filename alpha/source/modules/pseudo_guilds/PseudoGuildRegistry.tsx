// Module ID: 21363
// Function ID: 21364
// Name: PseudoGuildRegistry
// Dependencies: [21364, 5199, 2]
// Exports: initPseudoGuildLookup

// Module 21363 (PseudoGuildRegistry)
import PseudoGuildLookup from "PseudoGuildLookup" /* 5199 */;
import FavoritesPseudoGuild from "FavoritesPseudoGuild" /* 21364 */;
import size from "module_2" /* 2 */;

function getPseudoGuildRegistry() {
  return closure_2;
}
const items = [FavoritesPseudoGuild.favoritesDescriptor];
let closure_2 = freeze(items);
const result = size.fileFinishedImporting("modules/pseudo_guilds/PseudoGuildRegistry.tsx");

export { getPseudoGuildRegistry };
export function initPseudoGuildLookup() {
  const obj = PseudoGuildLookup;
  obj.setPseudoGuildLoader(getPseudoGuildRegistry);
}
