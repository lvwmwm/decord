// Module ID: 13451
// Function ID: 13452
// Name: NavigationTTIDefinition
// Dependencies: [1267, 1352, 2]

// Module 13451 (NavigationTTIDefinition)
import discord_common_AnalyticsUtils from "discord_common/AnalyticsUtils" /* 1267 */;
import AnalyticsSchema from "AnalyticsSchema" /* 1352 */;
import size from "module_2" /* 2 */;

const obj = { rootEventName: discord_common_AnalyticsUtils.SpanTtiNames.CHANNEL, componentEventName: AnalyticsSchema.SpanComponentNames.CHANNEL };
const result = size.fileFinishedImporting("modules/tti_analytics/native/navigation/NavigationTTIDefinition.tsx");

export const CHANNEL_NAVIGATION_TTI = obj;
