// Module ID: 5519
// Function ID: 5520
// Name: FavoritesUtils
// Dependencies: [5518, 1071, 2]
// Exports: isFavoritableChannel, isFavoritesGuildCategoryNameValid, isFavoritesGuildId

// Module 5519 (FavoritesUtils)
import Constants from "Constants" /* 1071 */;
import FavoritesConstants from "FavoritesConstants" /* 5518 */;
import size from "module_2" /* 2 */;

const FAVORITES_RAW_GUILD_ID = FavoritesConstants.FAVORITES_RAW_GUILD_ID;
const FAVORITES = Constants.FAVORITES;
const result = size.fileFinishedImporting("modules/favorites/FavoritesUtils.tsx");

export function isFavoritesGuildId(guildId) {
  return guildId === FAVORITES_RAW_GUILD_ID || guildId === FAVORITES;
}
export function isFavoritesGuildCategoryNameValid(name) {
  return "" !== name.trim();
}
export function isFavoritableChannel(record) {
  return !record.isCategory();
}
