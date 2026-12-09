// Module ID: 4977
// Function ID: 4978
// Name: BridgedStore
// Dependencies: [4978, 2]
// Exports: ensureValidMode

// Module 4977 (BridgedStore)
import FluxApi from "FluxApi" /* 4978 */;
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
