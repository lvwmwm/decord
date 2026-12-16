// Module ID: 8079
// Function ID: 8080
// Name: useStateChannelIsLive
// Dependencies: [5166, 504, 2]
// Exports: default

// Module 8079 (useStateChannelIsLive)
import StageInstanceStore from "StageInstanceStore" /* 5166 */;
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
