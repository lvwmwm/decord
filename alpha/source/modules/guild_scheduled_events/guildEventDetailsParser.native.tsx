// Module ID: 9454
// Function ID: 9455
// Name: guildEventDetailsParser
// Dependencies: [6887, 2]

// Module 9454 (guildEventDetailsParser)
import MarkupUtils from "MarkupUtils" /* 6887 */;
import size from "module_2" /* 2 */;

const reactParserForResult = MarkupUtils.reactParserFor(MarkupUtils.guildEventLocationRules);
const result = size.fileFinishedImporting("modules/guild_scheduled_events/guildEventDetailsParser.native.tsx");

export const guildEventDetailsParser = MarkupUtils.parseGuildEventDescription;
export const guildEventLocationParser = reactParserForResult;
