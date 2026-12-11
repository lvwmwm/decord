// Module ID: 6738
// Function ID: 6739
// Name: markup/ChannelUtils
// Dependencies: [5095, 2]
// Exports: isChannelTypeMentionable

// Module 6738 (markup/ChannelUtils)
import ChannelRecord from "ChannelRecord" /* 5095 */;
import size from "module_2" /* 2 */;

let _window;
let map;
({ isGuildSelectableChannelType: _window, isGuildVocalChannelType: map } = ChannelRecord);
const result = size.fileFinishedImporting("modules/markup/ChannelUtils.tsx");

export function isChannelTypeMentionable(type) {
  const tmp = React(type) || map(type);
  return tmp;
}
