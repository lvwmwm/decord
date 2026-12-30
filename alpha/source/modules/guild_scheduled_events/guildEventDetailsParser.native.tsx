// Module ID: 9458
// Function ID: 9459
// Name: guildEventDetailsParser
// Dependencies: [6890, 2]

// Module 9458 (guildEventDetailsParser)
import MarkupUtils from "MarkupUtils" /* 6890 */;
import size from "module_2" /* 2 */;

const reactParserForResult = MarkupUtils.reactParserFor(MarkupUtils.guildEventLocationRules);
const result = size.fileFinishedImporting("modules/guild_scheduled_events/guildEventDetailsParser.native.tsx");

export const guildEventDetailsParser = MarkupUtils.parseGuildEventDescription;
export const guildEventLocationParser = reactParserForResult;
