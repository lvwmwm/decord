// Module ID: 5275
// Function ID: 5276
// Name: BridgedStore
// Dependencies: [5276, 2]
// Exports: ensureValidMode

// Module 5275 (BridgedStore)
import FluxApi from "FluxApi" /* 5276 */;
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
