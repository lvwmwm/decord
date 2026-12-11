// Module ID: 5118
// Function ID: 5119
// Name: BridgedStore
// Dependencies: [5119, 2]
// Exports: ensureValidMode

// Module 5118 (BridgedStore)
import FluxApi from "FluxApi" /* 5119 */;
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
