// Module ID: 9258
// Function ID: 9259
// Name: guildEventDetailsParser
// Dependencies: [6723, 2]

// Module 9258 (guildEventDetailsParser)
import MarkupUtils from "MarkupUtils" /* 6723 */;
import size from "module_2" /* 2 */;

const reactParserForResult = MarkupUtils.reactParserFor(MarkupUtils.guildEventLocationRules);
const result = size.fileFinishedImporting("modules/guild_scheduled_events/guildEventDetailsParser.native.tsx");

export const guildEventDetailsParser = MarkupUtils.parseGuildEventDescription;
export const guildEventLocationParser = reactParserForResult;
