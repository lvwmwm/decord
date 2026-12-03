// Module ID: 19637
// Function ID: 19638
// Name: trackFavoritesGuildViewed
// Dependencies: [1388, 5006, 1071, 1390, 2112, 1257, 10585, 2]
// Exports: default

// Module 19637 (trackFavoritesGuildViewed)
import Constants from "Constants" /* 1071 */;
import AnalyticsUtilsDefault from "AnalyticsUtils" /* 1257 */;
import PremiumConstants from "PremiumConstants" /* 1390 */;
import PremiumTypeUtilsDefault from "PremiumTypeUtils" /* 2112 */;
import FavoritesGuildAnalytics from "FavoritesGuildAnalytics" /* 10585 */;
import UserStore from "UserStore" /* 1388 */;
import FavoriteStore from "FavoriteStore" /* 5006 */;
import size from "module_2" /* 2 */;

const AnalyticEvents = Constants.AnalyticEvents;
const PremiumTypes = PremiumConstants.PremiumTypes;
const result = size.fileFinishedImporting("modules/favorites/analytics/trackFavoritesGuildViewed.tsx");

export default function trackFavoritesGuildViewed() {
  let obj3;
  const obj = PremiumTypeUtilsDefault;
  const isPremiumExactlyResult = obj.isPremiumExactly(UserStore.getCurrentUser(), PremiumTypes.TIER_2);
  const obj2 = { source: obj3.consumeNextFavoritesGuildViewSource(), total_favorites: FavoriteStore.getFavoritesCountAgainstLimit(), is_xp_enabled: true, is_premium_tier_2: isPremiumExactlyResult };
  const track = AnalyticsUtilsDefault.track;
  const FAVORITES_GUILD_VIEWED = AnalyticEvents.FAVORITES_GUILD_VIEWED;
  AnalyticsUtilsDefault;
  obj3 = FavoritesGuildAnalytics;
  track(FAVORITES_GUILD_VIEWED, obj2);
};
