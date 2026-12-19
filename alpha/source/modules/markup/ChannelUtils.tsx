// Module ID: 6806
// Function ID: 6807
// Name: markup/ChannelUtils
// Dependencies: [5154, 2]
// Exports: isChannelTypeMentionable

// Module 6806 (markup/ChannelUtils)
import ChannelRecord from "ChannelRecord" /* 5154 */;
import size from "module_2" /* 2 */;

let _window;
let map;
({ isGuildSelectableChannelType: _window, isGuildVocalChannelType: map } = ChannelRecord);
const result = size.fileFinishedImporting("modules/markup/ChannelUtils.tsx");

export function isChannelTypeMentionable(type) {
  const tmp = React(type) || map(type);
  return tmp;
}
