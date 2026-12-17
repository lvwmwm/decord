// Module ID: 9352
// Function ID: 9353
// Name: guildEventDetailsParser
// Dependencies: [6809, 2]

// Module 9352 (guildEventDetailsParser)
import MarkupUtils from "MarkupUtils" /* 6809 */;
import size from "module_2" /* 2 */;

const reactParserForResult = MarkupUtils.reactParserFor(MarkupUtils.guildEventLocationRules);
const result = size.fileFinishedImporting("modules/guild_scheduled_events/guildEventDetailsParser.native.tsx");

export const guildEventDetailsParser = MarkupUtils.parseGuildEventDescription;
export const guildEventLocationParser = reactParserForResult;
