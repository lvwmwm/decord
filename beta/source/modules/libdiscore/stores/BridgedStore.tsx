// Module ID: 4920
// Function ID: 4921
// Name: BridgedStore
// Dependencies: [4921, 2]
// Exports: ensureValidMode

// Module 4920 (BridgedStore)
import FluxApi from "FluxApi" /* 4921 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/libdiscore/stores/BridgedStore.tsx");

export function ensureValidMode(typescript) {
  let str = "typescript";
  if ("typescript" === typescript) {
    str = typescript;
  } else {
    FluxApi;
  }
  return str;
}
