// Module ID: 5204
// Function ID: 5205
// Name: BridgedStore
// Dependencies: [5205, 2]
// Exports: ensureValidMode

// Module 5204 (BridgedStore)
import FluxApi from "FluxApi" /* 5205 */;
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
