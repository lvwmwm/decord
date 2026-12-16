// Module ID: 9340
// Function ID: 9341
// Name: guildEventDetailsParser
// Dependencies: [6794, 2]

// Module 9340 (guildEventDetailsParser)
import MarkupUtils from "MarkupUtils" /* 6794 */;
import size from "module_2" /* 2 */;

const reactParserForResult = MarkupUtils.reactParserFor(MarkupUtils.guildEventLocationRules);
const result = size.fileFinishedImporting("modules/guild_scheduled_events/guildEventDetailsParser.native.tsx");

export const guildEventDetailsParser = MarkupUtils.parseGuildEventDescription;
export const guildEventLocationParser = reactParserForResult;
