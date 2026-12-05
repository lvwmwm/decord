// Module ID: 10812
// Function ID: 10813
// Name: ChannelMuteUtils
// Dependencies: [2173, 2]
// Exports: getMuteSettings

// Module 10812 (ChannelMuteUtils)
import _modDef2173 from "module_2173" /* 2173 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/channel/ChannelMuteUtils.tsx");

export function getMuteSettings(selected_time_window) {
  let toISOStringResult;
  const mute_config = { selected_time_window, end_time: toISOStringResult };
  toISOStringResult = null;
  if (selected_time_window > 0) {
    const obj2 = _modDef2173();
    const addResult = obj2.add(selected_time_window, "second");
    toISOStringResult = addResult.toISOString();
  }
  return { muted: true, mute_config };
}
