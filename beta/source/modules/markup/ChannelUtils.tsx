// Module ID: 7140
// Function ID: 7141
// Name: markup/ChannelUtils
// Dependencies: [4954, 2]
// Exports: isChannelTypeMentionable

// Module 7140 (markup/ChannelUtils)
import ChannelRecord from "ChannelRecord" /* 4954 */;
import size from "module_2" /* 2 */;

let _window;
let map;
({ isGuildSelectableChannelType: _window, isGuildVocalChannelType: map } = ChannelRecord);
const result = size.fileFinishedImporting("modules/markup/ChannelUtils.tsx");

export function isChannelTypeMentionable(type) {
  const tmp = React(type) || map(type);
  return tmp;
}
