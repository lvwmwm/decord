// Module ID: 5176
// Function ID: 5177
// Name: BridgedStore
// Dependencies: [5177, 2]
// Exports: ensureValidMode

// Module 5176 (BridgedStore)
import FluxApi from "FluxApi" /* 5177 */;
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
