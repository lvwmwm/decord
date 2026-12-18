// Module ID: 6834
// Function ID: 6835
// Name: markup/ChannelUtils
// Dependencies: [5182, 2]
// Exports: isChannelTypeMentionable

// Module 6834 (markup/ChannelUtils)
import ChannelRecord from "ChannelRecord" /* 5182 */;
import size from "module_2" /* 2 */;

let _window;
let map;
({ isGuildSelectableChannelType: _window, isGuildVocalChannelType: map } = ChannelRecord);
const result = size.fileFinishedImporting("modules/markup/ChannelUtils.tsx");

export function isChannelTypeMentionable(type) {
  const tmp = React(type) || map(type);
  return tmp;
}
