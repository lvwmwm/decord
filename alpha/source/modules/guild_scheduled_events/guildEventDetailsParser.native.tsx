// Module ID: 9368
// Function ID: 9369
// Name: guildEventDetailsParser
// Dependencies: [6819, 2]

// Module 9368 (guildEventDetailsParser)
import MarkupUtils from "MarkupUtils" /* 6819 */;
import size from "module_2" /* 2 */;

const reactParserForResult = MarkupUtils.reactParserFor(MarkupUtils.guildEventLocationRules);
const result = size.fileFinishedImporting("modules/guild_scheduled_events/guildEventDetailsParser.native.tsx");

export const guildEventDetailsParser = MarkupUtils.parseGuildEventDescription;
export const guildEventLocationParser = reactParserForResult;
