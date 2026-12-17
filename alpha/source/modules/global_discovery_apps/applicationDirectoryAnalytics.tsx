// Module ID: 15426
// Function ID: 15427
// Name: applicationDirectoryAnalytics
// Dependencies: [5219, 5347, 1071, 1259, 2]
// Exports: trackAppDirectoryProfileEmbed

// Module 15426 (applicationDirectoryAnalytics)
import Constants from "Constants" /* 1071 */;
import AnalyticsUtilsDefault from "AnalyticsUtils" /* 1259 */;
import SelectedChannelStore from "SelectedChannelStore" /* 5219 */;
import SelectedGuildStore from "SelectedGuildStore" /* 5347 */;
import size from "module_2" /* 2 */;

const AnalyticEvents = Constants.AnalyticEvents;
const result = size.fileFinishedImporting("modules/global_discovery_apps/applicationDirectoryAnalytics.tsx");

export function trackAppDirectoryProfileEmbed(applicationId, storefront) {
  const obj = AnalyticsUtilsDefault;
  const obj2 = { application_id: applicationId, device_platform: "mobile_native", guild_id: SelectedGuildStore.getGuildId(), channel_id: SelectedChannelStore.getChannelId(), section: storefront };
  obj.track(AnalyticEvents.APP_DIRECTORY_PROFILE_EMBED_SENT, obj2);
}
