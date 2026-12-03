// Module ID: 5030
// Function ID: 5031
// Name: BridgedStore
// Dependencies: [5031, 2]
// Exports: ensureValidMode

// Module 5030 (BridgedStore)
import FluxApi from "FluxApi" /* 5031 */;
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
