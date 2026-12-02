// Module ID: 8414
// Function ID: 8415
// Name: applicationDirectoryAnalytics
// Dependencies: [5004, 5134, 1071, 1257, 2]
// Exports: trackAppDirectoryProfileEmbed

// Module 8414 (applicationDirectoryAnalytics)
import Constants from "Constants" /* 1071 */;
import AnalyticsUtilsDefault from "AnalyticsUtils" /* 1257 */;
import SelectedChannelStore from "SelectedChannelStore" /* 5004 */;
import SelectedGuildStore from "SelectedGuildStore" /* 5134 */;
import size from "module_2" /* 2 */;

const AnalyticEvents = Constants.AnalyticEvents;
const result = size.fileFinishedImporting("modules/global_discovery_apps/applicationDirectoryAnalytics.tsx");

export function trackAppDirectoryProfileEmbed(applicationId, storefront) {
  const obj = AnalyticsUtilsDefault;
  const obj2 = { application_id: applicationId, device_platform: "mobile_native", guild_id: SelectedGuildStore.getGuildId(), channel_id: SelectedChannelStore.getChannelId(), section: storefront };
  obj.track(AnalyticEvents.APP_DIRECTORY_PROFILE_EMBED_SENT, obj2);
}
