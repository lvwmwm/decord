// Module ID: 21322
// Function ID: 21323
// Name: PseudoGuildRegistry
// Dependencies: [21323, 21324, 5171, 2]
// Exports: initPseudoGuildLookup

// Module 21322 (PseudoGuildRegistry)
import PseudoGuildLookup from "PseudoGuildLookup" /* 5171 */;
import FavoritesPseudoGuild from "FavoritesPseudoGuild" /* 21323 */;
import CapGuildDescriptor from "CapGuildDescriptor" /* 21324 */;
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
