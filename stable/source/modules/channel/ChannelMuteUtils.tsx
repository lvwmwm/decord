// Module ID: 10900
// Function ID: 10901
// Name: ChannelMuteUtils
// Dependencies: [2174, 2]
// Exports: getMuteSettings

// Module 10900 (ChannelMuteUtils)
import _modDef2174 from "module_2174" /* 2174 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/channel/ChannelMuteUtils.tsx");

export function getMuteSettings(selected_time_window) {
  let toISOStringResult;
  const mute_config = { selected_time_window, end_time: toISOStringResult };
  toISOStringResult = null;
  if (selected_time_window > 0) {
    const obj2 = _modDef2174();
    const addResult = obj2.add(selected_time_window, "second");
    toISOStringResult = addResult.toISOString();
  }
  return { muted: true, mute_config };
}
