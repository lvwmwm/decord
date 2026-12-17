// Module ID: 5192
// Function ID: 5193
// Name: BridgedStore
// Dependencies: [5193, 2]
// Exports: ensureValidMode

// Module 5192 (BridgedStore)
import FluxApi from "FluxApi" /* 5193 */;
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
