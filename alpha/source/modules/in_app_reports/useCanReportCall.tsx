// Module ID: 14316
// Function ID: 14317
// Name: useCanReportCall
// Dependencies: [5594, 5302, 504, 14317, 2]
// Exports: default

// Module 14316 (useCanReportCall)
import RTCConnectionStore from "RTCConnectionStore" /* 5594 */;
import SelectedChannelStore from "SelectedChannelStore" /* 5302 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const result = size.fileFinishedImporting("modules/in_app_reports/useCanReportCall.tsx");

export default function useCanReportCall(arg0, location) {
  let closure_0;
  _require = arg0;
  const obj = require("get initialized");
  const items = [SelectedChannelStore, RTCConnectionStore];
  const items1 = [arg0];
  const stateFromStores = obj.useStateFromStores(items, () => {
    const isConnectedResult = null != closure_0 && obj.isGuildVoice() && null != obj.guild_id && SelectedChannelStore.getVoiceChannelId() === obj.id && RTCConnectionStore.isConnected();
    return isConnectedResult;
  }, items1);
  const obj2 = require("IarCallReportingExperiment");
  return obj2.useIsIarCallReportingEnabled(location, stateFromStores);
};
