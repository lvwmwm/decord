// Module ID: 9213
// Function ID: 9214
// Name: guildEventDetailsParser
// Dependencies: [6691, 2]

// Module 9213 (guildEventDetailsParser)
import MarkupUtils from "MarkupUtils" /* 6691 */;
import size from "module_2" /* 2 */;

const reactParserForResult = MarkupUtils.reactParserFor(MarkupUtils.guildEventLocationRules);
const result = size.fileFinishedImporting("modules/guild_scheduled_events/guildEventDetailsParser.native.tsx");

export const guildEventDetailsParser = MarkupUtils.parseGuildEventDescription;
export const guildEventLocationParser = reactParserForResult;
