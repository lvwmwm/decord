// Module ID: 6904
// Function ID: 6905
// Name: markup/ChannelUtils
// Dependencies: [5253, 2]
// Exports: isChannelTypeMentionable

// Module 6904 (markup/ChannelUtils)
import ChannelRecord from "ChannelRecord" /* 5253 */;
import size from "module_2" /* 2 */;

let _window;
let map;
({ isGuildSelectableChannelType: _window, isGuildVocalChannelType: map } = ChannelRecord);
const result = size.fileFinishedImporting("modules/markup/ChannelUtils.tsx");

export function isChannelTypeMentionable(type) {
  const tmp = React(type) || map(type);
  return tmp;
}
