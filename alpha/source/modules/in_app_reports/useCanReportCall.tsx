// Module ID: 14083
// Function ID: 14084
// Name: useCanReportCall
// Dependencies: [5523, 5231, 504, 14084, 2]
// Exports: default

// Module 14083 (useCanReportCall)
import RTCConnectionStore from "RTCConnectionStore" /* 5523 */;
import SelectedChannelStore from "SelectedChannelStore" /* 5231 */;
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
