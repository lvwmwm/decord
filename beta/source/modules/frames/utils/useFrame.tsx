// Module ID: 19897
// Function ID: 19898
// Name: useFrame
// Dependencies: [5577, 504, 2]
// Exports: default

// Module 19897 (useFrame)
import FramesStore from "FramesStore" /* 5577 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const result = size.fileFinishedImporting("modules/frames/utils/useFrame.tsx");

export default function useFrame(arg0) {
  let closure_0;
  _require = arg0;
  const items = [FramesStore];
  const items1 = [arg0];
  const obj = require("get initialized");
  return obj.useStateFromStores(items, () => FramesStore.getFrame(closure_0), items1);
};
