// Module ID: 5187
// Function ID: 5188
// Name: BridgedStore
// Dependencies: [5188, 2]
// Exports: ensureValidMode

// Module 5187 (BridgedStore)
import FluxApi from "FluxApi" /* 5188 */;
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
