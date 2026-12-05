// Module ID: 18368
// Function ID: 18369
// Name: GlobalDiscoveryGamesConstants
// Dependencies: [1088, 2]

// Module 18368 (GlobalDiscoveryGamesConstants)
import DurationsDefault from "Durations" /* 1088 */;
import size from "module_2" /* 2 */;

const result = 15 * DurationsDefault.Millis.MINUTE;
const result1 = 30 * DurationsDefault.Millis.SECOND;
const result2 = 5 * DurationsDefault.Millis.MINUTE;
const result3 = size.fileFinishedImporting("modules/global_discovery/games/GlobalDiscoveryGamesConstants.tsx");

export const GlobalDiscoveryGamesView = { FEATURED: "featured", TRENDING: "trending" };
export const GLOBAL_DISCOVERY_GAMES_SHELF_MAX_GAMES = 8;
export const GLOBAL_DISCOVERY_GAMES_TRENDING_MAX_GAMES = 10;
export const GLOBAL_DISCOVERY_GAMES_TRENDING_NEW_RELEASE_WINDOW_DAYS = 7;
export const GLOBAL_DISCOVERY_GAMES_TRENDING_COVER_IMAGE_SIZE = 512;
export const GLOBAL_DISCOVERY_GAMES_TRENDING_MAX_CATEGORY_LABELS = 2;
export const GLOBAL_DISCOVERY_GAMES_SEARCH_DROPDOWN_NAV_ID = "global-discovery-games-search-dropdown";
export const GLOBAL_DISCOVERY_GAMES_JUMP_BACK_IN_MAX_GAMES = 5;
export const GLOBAL_DISCOVERY_GAMES_LATEST_ANNOUNCEMENT_MAX_AGE_MS = result;
export const GLOBAL_DISCOVERY_GAMES_LATEST_ANNOUNCEMENT_BACKOFF_MIN_MS = result1;
export const GLOBAL_DISCOVERY_GAMES_LATEST_ANNOUNCEMENT_BACKOFF_MAX_MS = result2;
