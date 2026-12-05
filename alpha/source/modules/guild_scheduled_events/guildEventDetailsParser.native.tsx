// Module ID: 9186
// Function ID: 9187
// Name: guildEventDetailsParser
// Dependencies: [6666, 2]

// Module 9186 (guildEventDetailsParser)
import MarkupUtils from "MarkupUtils" /* 6666 */;
import size from "module_2" /* 2 */;

const reactParserForResult = MarkupUtils.reactParserFor(MarkupUtils.guildEventLocationRules);
const result = size.fileFinishedImporting("modules/guild_scheduled_events/guildEventDetailsParser.native.tsx");

export const guildEventDetailsParser = MarkupUtils.parseGuildEventDescription;
export const guildEventLocationParser = reactParserForResult;
