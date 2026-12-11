// Module ID: 6733
// Function ID: 6734
// Name: markup/ChannelUtils
// Dependencies: [5091, 2]
// Exports: isChannelTypeMentionable

// Module 6733 (markup/ChannelUtils)
import ChannelRecord from "ChannelRecord" /* 5091 */;
import size from "module_2" /* 2 */;

let _window;
let map;
({ isGuildSelectableChannelType: _window, isGuildVocalChannelType: map } = ChannelRecord);
const result = size.fileFinishedImporting("modules/markup/ChannelUtils.tsx");

export function isChannelTypeMentionable(type) {
  const tmp = React(type) || map(type);
  return tmp;
}
