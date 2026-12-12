// Module ID: 6739
// Function ID: 6740
// Name: markup/ChannelUtils
// Dependencies: [5097, 2]
// Exports: isChannelTypeMentionable

// Module 6739 (markup/ChannelUtils)
import ChannelRecord from "ChannelRecord" /* 5097 */;
import size from "module_2" /* 2 */;

let _window;
let map;
({ isGuildSelectableChannelType: _window, isGuildVocalChannelType: map } = ChannelRecord);
const result = size.fileFinishedImporting("modules/markup/ChannelUtils.tsx");

export function isChannelTypeMentionable(type) {
  const tmp = React(type) || map(type);
  return tmp;
}
