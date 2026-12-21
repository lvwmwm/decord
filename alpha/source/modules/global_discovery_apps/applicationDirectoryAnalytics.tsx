// Module ID: 15522
// Function ID: 15523
// Name: applicationDirectoryAnalytics
// Dependencies: [5203, 5669, 1071, 1259, 2]
// Exports: trackAppDirectoryProfileEmbed

// Module 15522 (applicationDirectoryAnalytics)
import Constants from "Constants" /* 1071 */;
import AnalyticsUtilsDefault from "AnalyticsUtils" /* 1259 */;
import SelectedChannelStore from "SelectedChannelStore" /* 5203 */;
import SelectedGuildStore from "SelectedGuildStore" /* 5669 */;
import size from "module_2" /* 2 */;

const AnalyticEvents = Constants.AnalyticEvents;
const result = size.fileFinishedImporting("modules/global_discovery_apps/applicationDirectoryAnalytics.tsx");

export function trackAppDirectoryProfileEmbed(applicationId, storefront) {
  const obj = AnalyticsUtilsDefault;
  const obj2 = { application_id: applicationId, device_platform: "mobile_native", guild_id: SelectedGuildStore.getGuildId(), channel_id: SelectedChannelStore.getChannelId(), section: storefront };
  obj.track(AnalyticEvents.APP_DIRECTORY_PROFILE_EMBED_SENT, obj2);
}
