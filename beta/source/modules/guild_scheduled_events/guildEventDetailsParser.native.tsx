// Module ID: 9189
// Function ID: 9190
// Name: guildEventDetailsParser
// Dependencies: [6669, 2]

// Module 9189 (guildEventDetailsParser)
import MarkupUtils from "MarkupUtils" /* 6669 */;
import size from "module_2" /* 2 */;

const reactParserForResult = MarkupUtils.reactParserFor(MarkupUtils.guildEventLocationRules);
const result = size.fileFinishedImporting("modules/guild_scheduled_events/guildEventDetailsParser.native.tsx");

export const guildEventDetailsParser = MarkupUtils.parseGuildEventDescription;
export const guildEventLocationParser = reactParserForResult;
