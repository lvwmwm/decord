// Module ID: 6642
// Function ID: 6643
// Name: markup/ChannelUtils
// Dependencies: [5007, 2]
// Exports: isChannelTypeMentionable

// Module 6642 (markup/ChannelUtils)
import ChannelRecord from "ChannelRecord" /* 5007 */;
import size from "module_2" /* 2 */;

let _window;
let map;
({ isGuildSelectableChannelType: _window, isGuildVocalChannelType: map } = ChannelRecord);
const result = size.fileFinishedImporting("modules/markup/ChannelUtils.tsx");

export function isChannelTypeMentionable(type) {
  const tmp = React(type) || map(type);
  return tmp;
}
