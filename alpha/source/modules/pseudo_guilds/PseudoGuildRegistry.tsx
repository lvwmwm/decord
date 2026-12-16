// Module ID: 21268
// Function ID: 21269
// Name: PseudoGuildRegistry
// Dependencies: [21269, 5182, 2]
// Exports: initPseudoGuildLookup

// Module 21268 (PseudoGuildRegistry)
import PseudoGuildLookup from "PseudoGuildLookup" /* 5182 */;
import FavoritesPseudoGuild from "FavoritesPseudoGuild" /* 21269 */;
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
