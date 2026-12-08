// Module ID: 5065
// Function ID: 5066
// Name: BridgedStore
// Dependencies: [5066, 2]
// Exports: ensureValidMode

// Module 5065 (BridgedStore)
import FluxApi from "FluxApi" /* 5066 */;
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
