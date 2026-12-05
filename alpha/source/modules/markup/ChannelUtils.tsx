// Module ID: 6708
// Function ID: 6709
// Name: markup/ChannelUtils
// Dependencies: [5071, 2]
// Exports: isChannelTypeMentionable

// Module 6708 (markup/ChannelUtils)
import ChannelRecord from "ChannelRecord" /* 5071 */;
import size from "module_2" /* 2 */;

let _window;
let map;
({ isGuildSelectableChannelType: _window, isGuildVocalChannelType: map } = ChannelRecord);
const result = size.fileFinishedImporting("modules/markup/ChannelUtils.tsx");

export function isChannelTypeMentionable(type) {
  const tmp = React(type) || map(type);
  return tmp;
}
