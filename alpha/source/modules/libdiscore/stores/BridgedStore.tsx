// Module ID: 5114
// Function ID: 5115
// Name: BridgedStore
// Dependencies: [5115, 2]
// Exports: ensureValidMode

// Module 5114 (BridgedStore)
import FluxApi from "FluxApi" /* 5115 */;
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
