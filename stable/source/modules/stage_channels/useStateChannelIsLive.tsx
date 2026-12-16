// Module ID: 7945
// Function ID: 7946
// Name: useStateChannelIsLive
// Dependencies: [5042, 504, 2]
// Exports: default

// Module 7945 (useStateChannelIsLive)
import StageInstanceStore from "StageInstanceStore" /* 5042 */;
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
