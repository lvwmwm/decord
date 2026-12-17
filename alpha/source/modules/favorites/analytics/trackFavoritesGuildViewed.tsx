// Module ID: 19890
// Function ID: 19891
// Name: trackFavoritesGuildViewed
// Dependencies: [1391, 5523, 1071, 1393, 2116, 1259, 10904, 2]
// Exports: default

// Module 19890 (trackFavoritesGuildViewed)
import Constants from "Constants" /* 1071 */;
import AnalyticsUtilsDefault from "AnalyticsUtils" /* 1259 */;
import PremiumConstants from "PremiumConstants" /* 1393 */;
import PremiumTypeUtilsDefault from "PremiumTypeUtils" /* 2116 */;
import FavoritesGuildAnalytics from "FavoritesGuildAnalytics" /* 10904 */;
import UserStore from "UserStore" /* 1391 */;
import FavoriteStore from "FavoriteStore" /* 5523 */;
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
