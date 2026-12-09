// Module ID: 14556
// Function ID: 14557
// Name: GuildTagAnalytics
// Dependencies: [1071, 1258, 2]
// Exports: trackServerTagCreateClicked

// Module 14556 (GuildTagAnalytics)
import Constants from "Constants" /* 1071 */;
import AnalyticsUtilsDefault from "AnalyticsUtils" /* 1258 */;
import size from "module_2" /* 2 */;

const AnalyticEvents = Constants.AnalyticEvents;
const result = size.fileFinishedImporting("modules/guild_tag/GuildTagAnalytics.tsx");

export function trackServerTagCreateClicked(GuildProfileCreateTagUpsell_str, blocked_by_unsaved_changes) {
  const obj = AnalyticsUtilsDefault;
  const obj2 = { location: GuildProfileCreateTagUpsell_str, blocked_by_unsaved_changes };
  obj.track(AnalyticEvents.SERVER_TAG_CREATE_CLICKED, obj2);
}
