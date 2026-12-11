// Module ID: 9247
// Function ID: 9248
// Name: guildEventDetailsParser
// Dependencies: [6718, 2]

// Module 9247 (guildEventDetailsParser)
import MarkupUtils from "MarkupUtils" /* 6718 */;
import size from "module_2" /* 2 */;

const reactParserForResult = MarkupUtils.reactParserFor(MarkupUtils.guildEventLocationRules);
const result = size.fileFinishedImporting("modules/guild_scheduled_events/guildEventDetailsParser.native.tsx");

export const guildEventDetailsParser = MarkupUtils.parseGuildEventDescription;
export const guildEventLocationParser = reactParserForResult;
