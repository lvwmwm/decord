// Module ID: 5094
// Function ID: 5095
// Name: BridgedStore
// Dependencies: [5095, 2]
// Exports: ensureValidMode

// Module 5094 (BridgedStore)
import FluxApi from "FluxApi" /* 5095 */;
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
