// Module ID: 21330
// Function ID: 21331
// Name: PseudoGuildRegistry
// Dependencies: [21331, 21332, 5171, 2]
// Exports: initPseudoGuildLookup

// Module 21330 (PseudoGuildRegistry)
import PseudoGuildLookup from "PseudoGuildLookup" /* 5171 */;
import FavoritesPseudoGuild from "FavoritesPseudoGuild" /* 21331 */;
import CapGuildDescriptor from "CapGuildDescriptor" /* 21332 */;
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
