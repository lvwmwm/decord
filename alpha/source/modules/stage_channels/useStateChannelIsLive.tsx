// Module ID: 7961
// Function ID: 7962
// Name: useStateChannelIsLive
// Dependencies: [5058, 504, 2]
// Exports: default

// Module 7961 (useStateChannelIsLive)
import StageInstanceStore from "StageInstanceStore" /* 5058 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const result = size.fileFinishedImporting("modules/stage_channels/useStateChannelIsLive.tsx");

export default function useStageChannelIsLive(arg0) {
  let closure_0;
  _require = arg0;
  const items = [StageInstanceStore];
  const items1 = [arg0];
  const obj = require("get initialized");
  return obj.useStateFromStores(items, () => StageInstanceStore.isLive(closure_0), items1);
};
