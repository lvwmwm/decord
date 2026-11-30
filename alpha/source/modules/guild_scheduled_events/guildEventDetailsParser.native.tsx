// Module ID: 8593
// Function ID: 8594
// Name: guildEventDetailsParser
// Dependencies: [7068, 2]

// Module 8593 (guildEventDetailsParser)
import MarkupUtils from "MarkupUtils" /* 7068 */;
import size from "module_2" /* 2 */;

const reactParserForResult = MarkupUtils.reactParserFor(MarkupUtils.guildEventLocationRules);
const result = size.fileFinishedImporting("modules/guild_scheduled_events/guildEventDetailsParser.native.tsx");

export const guildEventDetailsParser = MarkupUtils.parseGuildEventDescription;
export const guildEventLocationParser = reactParserForResult;
