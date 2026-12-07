// Module ID: 9187
// Function ID: 9188
// Name: guildEventDetailsParser
// Dependencies: [6667, 2]

// Module 9187 (guildEventDetailsParser)
import MarkupUtils from "MarkupUtils" /* 6667 */;
import size from "module_2" /* 2 */;

const reactParserForResult = MarkupUtils.reactParserFor(MarkupUtils.guildEventLocationRules);
const result = size.fileFinishedImporting("modules/guild_scheduled_events/guildEventDetailsParser.native.tsx");

export const guildEventDetailsParser = MarkupUtils.parseGuildEventDescription;
export const guildEventLocationParser = reactParserForResult;
