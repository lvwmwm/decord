// Module ID: 5121
// Function ID: 5122
// Name: FluxApi
// Dependencies: [1367, 2]
// Exports: hasFluxApi

// Module 5121 (FluxApi)
import shim_mod from "shim" /* 1367 */;
import size from "module_2" /* 2 */;

let shim = shim_mod;
shim = shim.getFluxApi();
const result = size.fileFinishedImporting("modules/libdiscore/FluxApi.tsx");

export const FLUX_API = shim;
export function hasFluxApi() {
  return null != shim;
}
