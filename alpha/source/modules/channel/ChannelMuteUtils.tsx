// Module ID: 11427
// Function ID: 11428
// Name: ChannelMuteUtils
// Dependencies: [2178, 2]
// Exports: getMuteSettings

// Module 11427 (ChannelMuteUtils)
import _modDef2178 from "module_2178" /* 2178 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/channel/ChannelMuteUtils.tsx");

export function getMuteSettings(selected_time_window) {
  let toISOStringResult;
  const mute_config = { selected_time_window, end_time: toISOStringResult };
  toISOStringResult = null;
  if (selected_time_window > 0) {
    const obj2 = _modDef2178();
    const addResult = obj2.add(selected_time_window, "second");
    toISOStringResult = addResult.toISOString();
  }
  return { muted: true, mute_config };
}
