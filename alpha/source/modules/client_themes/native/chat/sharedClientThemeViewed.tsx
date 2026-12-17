// Module ID: 13169
// Function ID: 13170
// Name: sharedClientThemeViewed
// Dependencies: [5853, 1267, 2]
// Exports: handleSharedClientThemeViewed

// Module 13169 (sharedClientThemeViewed)
import discord_common_AnalyticsUtils from "discord_common/AnalyticsUtils" /* 1267 */;
import useTrackImpression from "useTrackImpression" /* 5853 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/client_themes/native/chat/sharedClientThemeViewed.tsx");

export function handleSharedClientThemeViewed() {
  const obj = useTrackImpression;
  const obj2 = { type: discord_common_AnalyticsUtils.ImpressionTypes.VIEW, name: discord_common_AnalyticsUtils.ImpressionNames.CUSTOM_THEME_SHARE, properties: {} };
  obj.trackImpression(obj2);
}
