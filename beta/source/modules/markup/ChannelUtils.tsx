// Module ID: 6902
// Function ID: 6903
// Name: markup/ChannelUtils
// Dependencies: [5251, 2]
// Exports: isChannelTypeMentionable

// Module 6902 (markup/ChannelUtils)
import ChannelRecord from "ChannelRecord" /* 5251 */;
import size from "module_2" /* 2 */;

let _window;
let map;
({ isGuildSelectableChannelType: _window, isGuildVocalChannelType: map } = ChannelRecord);
const result = size.fileFinishedImporting("modules/markup/ChannelUtils.tsx");

export function isChannelTypeMentionable(type) {
  const tmp = React(type) || map(type);
  return tmp;
}
