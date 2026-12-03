// Module ID: 9150
// Function ID: 9151
// Name: guildEventDetailsParser
// Dependencies: [6627, 2]

// Module 9150 (guildEventDetailsParser)
import MarkupUtils from "MarkupUtils" /* 6627 */;
import size from "module_2" /* 2 */;

const reactParserForResult = MarkupUtils.reactParserFor(MarkupUtils.guildEventLocationRules);
const result = size.fileFinishedImporting("modules/guild_scheduled_events/guildEventDetailsParser.native.tsx");

export const guildEventDetailsParser = MarkupUtils.parseGuildEventDescription;
export const guildEventLocationParser = reactParserForResult;
