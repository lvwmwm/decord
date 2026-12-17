// Module ID: 6824
// Function ID: 6825
// Name: markup/ChannelUtils
// Dependencies: [5170, 2]
// Exports: isChannelTypeMentionable

// Module 6824 (markup/ChannelUtils)
import ChannelRecord from "ChannelRecord" /* 5170 */;
import size from "module_2" /* 2 */;

let _window;
let map;
({ isGuildSelectableChannelType: _window, isGuildVocalChannelType: map } = ChannelRecord);
const result = size.fileFinishedImporting("modules/markup/ChannelUtils.tsx");

export function isChannelTypeMentionable(type) {
  const tmp = React(type) || map(type);
  return tmp;
}
