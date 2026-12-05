// Module ID: 6681
// Function ID: 6682
// Name: markup/ChannelUtils
// Dependencies: [5039, 2]
// Exports: isChannelTypeMentionable

// Module 6681 (markup/ChannelUtils)
import ChannelRecord from "ChannelRecord" /* 5039 */;
import size from "module_2" /* 2 */;

let _window;
let map;
({ isGuildSelectableChannelType: _window, isGuildVocalChannelType: map } = ChannelRecord);
const result = size.fileFinishedImporting("modules/markup/ChannelUtils.tsx");

export function isChannelTypeMentionable(type) {
  const tmp = React(type) || map(type);
  return tmp;
}
