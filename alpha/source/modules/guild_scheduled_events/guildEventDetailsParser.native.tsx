// Module ID: 9263
// Function ID: 9264
// Name: guildEventDetailsParser
// Dependencies: [6724, 2]

// Module 9263 (guildEventDetailsParser)
import MarkupUtils from "MarkupUtils" /* 6724 */;
import size from "module_2" /* 2 */;

const reactParserForResult = MarkupUtils.reactParserFor(MarkupUtils.guildEventLocationRules);
const result = size.fileFinishedImporting("modules/guild_scheduled_events/guildEventDetailsParser.native.tsx");

export const guildEventDetailsParser = MarkupUtils.parseGuildEventDescription;
export const guildEventLocationParser = reactParserForResult;
