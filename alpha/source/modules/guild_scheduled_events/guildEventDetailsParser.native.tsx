// Module ID: 9211
// Function ID: 9212
// Name: guildEventDetailsParser
// Dependencies: [6684, 2]

// Module 9211 (guildEventDetailsParser)
import MarkupUtils from "MarkupUtils" /* 6684 */;
import size from "module_2" /* 2 */;

const reactParserForResult = MarkupUtils.reactParserFor(MarkupUtils.guildEventLocationRules);
const result = size.fileFinishedImporting("modules/guild_scheduled_events/guildEventDetailsParser.native.tsx");

export const guildEventDetailsParser = MarkupUtils.parseGuildEventDescription;
export const guildEventLocationParser = reactParserForResult;
