// Module ID: 12860
// Function ID: 12861
// Name: sharedClientThemeViewed
// Dependencies: [5717, 1266, 2]
// Exports: handleSharedClientThemeViewed

// Module 12860 (sharedClientThemeViewed)
import discord_common_AnalyticsUtils from "discord_common/AnalyticsUtils" /* 1266 */;
import useTrackImpression from "useTrackImpression" /* 5717 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/client_themes/native/chat/sharedClientThemeViewed.tsx");

export function handleSharedClientThemeViewed() {
  const obj = useTrackImpression;
  const obj2 = { type: discord_common_AnalyticsUtils.ImpressionTypes.VIEW, name: discord_common_AnalyticsUtils.ImpressionNames.CUSTOM_THEME_SHARE, properties: {} };
  obj.trackImpression(obj2);
}
