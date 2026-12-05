// Module ID: 12814
// Function ID: 12815
// Name: sharedClientThemeViewed
// Dependencies: [5714, 1266, 2]
// Exports: handleSharedClientThemeViewed

// Module 12814 (sharedClientThemeViewed)
import discord_common_AnalyticsUtils from "discord_common/AnalyticsUtils" /* 1266 */;
import useTrackImpression from "useTrackImpression" /* 5714 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/client_themes/native/chat/sharedClientThemeViewed.tsx");

export function handleSharedClientThemeViewed() {
  const obj = useTrackImpression;
  const obj2 = { type: discord_common_AnalyticsUtils.ImpressionTypes.VIEW, name: discord_common_AnalyticsUtils.ImpressionNames.CUSTOM_THEME_SHARE, properties: {} };
  obj.trackImpression(obj2);
}
