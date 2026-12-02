// Module ID: 8650
// Function ID: 8651
// Name: guildEventDetailsParser
// Dependencies: [7125, 2]

// Module 8650 (guildEventDetailsParser)
import MarkupUtils from "MarkupUtils" /* 7125 */;
import size from "module_2" /* 2 */;

const reactParserForResult = MarkupUtils.reactParserFor(MarkupUtils.guildEventLocationRules);
const result = size.fileFinishedImporting("modules/guild_scheduled_events/guildEventDetailsParser.native.tsx");

export const guildEventDetailsParser = MarkupUtils.parseGuildEventDescription;
export const guildEventLocationParser = reactParserForResult;
