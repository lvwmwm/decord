// Module ID: 5120
// Function ID: 5121
// Name: BridgedStore
// Dependencies: [5121, 2]
// Exports: ensureValidMode

// Module 5120 (BridgedStore)
import FluxApi from "FluxApi" /* 5121 */;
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
