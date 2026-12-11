// Module ID: 13900
// Function ID: 13901
// Name: useCanReportCall
// Dependencies: [5447, 5141, 504, 13901, 2]
// Exports: default

// Module 13900 (useCanReportCall)
import RTCConnectionStore from "RTCConnectionStore" /* 5447 */;
import SelectedChannelStore from "SelectedChannelStore" /* 5141 */;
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
