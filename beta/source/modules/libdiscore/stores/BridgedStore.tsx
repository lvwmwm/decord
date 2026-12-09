// Module ID: 5064
// Function ID: 5065
// Name: BridgedStore
// Dependencies: [5065, 2]
// Exports: ensureValidMode

// Module 5064 (BridgedStore)
import FluxApi from "FluxApi" /* 5065 */;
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
