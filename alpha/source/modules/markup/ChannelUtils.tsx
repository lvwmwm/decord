// Module ID: 6699
// Function ID: 6700
// Name: markup/ChannelUtils
// Dependencies: [5057, 2]
// Exports: isChannelTypeMentionable

// Module 6699 (markup/ChannelUtils)
import ChannelRecord from "ChannelRecord" /* 5057 */;
import size from "module_2" /* 2 */;

let _window;
let map;
({ isGuildSelectableChannelType: _window, isGuildVocalChannelType: map } = ChannelRecord);
const result = size.fileFinishedImporting("modules/markup/ChannelUtils.tsx");

export function isChannelTypeMentionable(type) {
  const tmp = React(type) || map(type);
  return tmp;
}
