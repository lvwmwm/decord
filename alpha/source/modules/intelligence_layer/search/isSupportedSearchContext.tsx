// Module ID: 13049
// Function ID: 13050
// Name: isSupportedSearchContext
// Dependencies: [1071, 5028, 2]
// Exports: isSupportedSearchContext

// Module 13049 (isSupportedSearchContext)
import Constants from "Constants" /* 1071 */;
import FavoritesUtils from "FavoritesUtils" /* 5028 */;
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
