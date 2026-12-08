// Module ID: 6685
// Function ID: 6686
// Name: markup/ChannelUtils
// Dependencies: [5042, 2]
// Exports: isChannelTypeMentionable

// Module 6685 (markup/ChannelUtils)
import ChannelRecord from "ChannelRecord" /* 5042 */;
import size from "module_2" /* 2 */;

let _window;
let map;
({ isGuildSelectableChannelType: _window, isGuildVocalChannelType: map } = ChannelRecord);
const result = size.fileFinishedImporting("modules/markup/ChannelUtils.tsx");

export function isChannelTypeMentionable(type) {
  const tmp = React(type) || map(type);
  return tmp;
}
