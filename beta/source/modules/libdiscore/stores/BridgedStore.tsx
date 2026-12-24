// Module ID: 5273
// Function ID: 5274
// Name: BridgedStore
// Dependencies: [5274, 2]
// Exports: ensureValidMode

// Module 5273 (BridgedStore)
import FluxApi from "FluxApi" /* 5274 */;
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
