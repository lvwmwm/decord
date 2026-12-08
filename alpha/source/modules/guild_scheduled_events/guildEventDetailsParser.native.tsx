// Module ID: 9195
// Function ID: 9196
// Name: guildEventDetailsParser
// Dependencies: [6670, 2]

// Module 9195 (guildEventDetailsParser)
import MarkupUtils from "MarkupUtils" /* 6670 */;
import size from "module_2" /* 2 */;

const reactParserForResult = MarkupUtils.reactParserFor(MarkupUtils.guildEventLocationRules);
const result = size.fileFinishedImporting("modules/guild_scheduled_events/guildEventDetailsParser.native.tsx");

export const guildEventDetailsParser = MarkupUtils.parseGuildEventDescription;
export const guildEventLocationParser = reactParserForResult;
