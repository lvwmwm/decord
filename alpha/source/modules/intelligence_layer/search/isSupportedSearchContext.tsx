// Module ID: 12231
// Function ID: 12232
// Name: isSupportedSearchContext
// Dependencies: [1071, 5502, 2]
// Exports: isSupportedSearchContext

// Module 12231 (isSupportedSearchContext)
import Constants from "Constants" /* 1071 */;
import FavoritesUtils from "FavoritesUtils" /* 5502 */;
import size from "module_2" /* 2 */;

const SearchTypes = Constants.SearchTypes;
const result = size.fileFinishedImporting("modules/intelligence_layer/search/isSupportedSearchContext.tsx");

export function isSupportedSearchContext(type) {
  let tmp2 = type.type === SearchTypes.GUILD || type.type === tmp.GUILD_CHANNEL;
  if (tmp2) {
    const obj = FavoritesUtils;
    tmp2 = !obj.isFavoritesGuildId(type.guildId);
  }
  return tmp2;
}
