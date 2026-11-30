// Module ID: 10673
// Function ID: 10674
// Name: ChannelMuteUtils
// Dependencies: [2170, 2]
// Exports: getMuteSettings

// Module 10673 (ChannelMuteUtils)
import _modDef2170 from "module_2170" /* 2170 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/channel/ChannelMuteUtils.tsx");

export function getMuteSettings(selected_time_window) {
  let toISOStringResult;
  const mute_config = { selected_time_window, end_time: toISOStringResult };
  toISOStringResult = null;
  if (selected_time_window > 0) {
    const obj2 = _modDef2170();
    const addResult = obj2.add(selected_time_window, "second");
    toISOStringResult = addResult.toISOString();
  }
  return { muted: true, mute_config };
}
