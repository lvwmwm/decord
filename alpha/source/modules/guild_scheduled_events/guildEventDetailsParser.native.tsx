// Module ID: 9456
// Function ID: 9457
// Name: guildEventDetailsParser
// Dependencies: [6889, 2]

// Module 9456 (guildEventDetailsParser)
import MarkupUtils from "MarkupUtils" /* 6889 */;
import size from "module_2" /* 2 */;

const reactParserForResult = MarkupUtils.reactParserFor(MarkupUtils.guildEventLocationRules);
const result = size.fileFinishedImporting("modules/guild_scheduled_events/guildEventDetailsParser.native.tsx");

export const guildEventDetailsParser = MarkupUtils.parseGuildEventDescription;
export const guildEventLocationParser = reactParserForResult;
