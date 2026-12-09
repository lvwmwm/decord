// Module ID: 6684
// Function ID: 6685
// Name: markup/ChannelUtils
// Dependencies: [5041, 2]
// Exports: isChannelTypeMentionable

// Module 6684 (markup/ChannelUtils)
import ChannelRecord from "ChannelRecord" /* 5041 */;
import size from "module_2" /* 2 */;

let _window;
let map;
({ isGuildSelectableChannelType: _window, isGuildVocalChannelType: map } = ChannelRecord);
const result = size.fileFinishedImporting("modules/markup/ChannelUtils.tsx");

export function isChannelTypeMentionable(type) {
  const tmp = React(type) || map(type);
  return tmp;
}
