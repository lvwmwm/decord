// Module ID: 6809
// Function ID: 6810
// Name: markup/ChannelUtils
// Dependencies: [5165, 2]
// Exports: isChannelTypeMentionable

// Module 6809 (markup/ChannelUtils)
import ChannelRecord from "ChannelRecord" /* 5165 */;
import size from "module_2" /* 2 */;

let _window;
let map;
({ isGuildSelectableChannelType: _window, isGuildVocalChannelType: map } = ChannelRecord);
const result = size.fileFinishedImporting("modules/markup/ChannelUtils.tsx");

export function isChannelTypeMentionable(type) {
  const tmp = React(type) || map(type);
  return tmp;
}
