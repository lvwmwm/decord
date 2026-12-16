// Module ID: 5188
// Function ID: 5189
// Name: FluxApi
// Dependencies: [1368, 2]
// Exports: hasFluxApi

// Module 5188 (FluxApi)
import shim_mod from "shim" /* 1368 */;
import size from "module_2" /* 2 */;

let shim = shim_mod;
shim = shim.getFluxApi();
const result = size.fileFinishedImporting("modules/libdiscore/FluxApi.tsx");

export const FLUX_API = shim;
export function hasFluxApi() {
  return null != shim;
}
