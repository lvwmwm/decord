// Module ID: 5276
// Function ID: 5277
// Name: FluxApi
// Dependencies: [1369, 2]
// Exports: hasFluxApi

// Module 5276 (FluxApi)
import shim_mod from "shim" /* 1369 */;
import size from "module_2" /* 2 */;

let shim = shim_mod;
shim = shim.getFluxApi();
const result = size.fileFinishedImporting("modules/libdiscore/FluxApi.tsx");

export const FLUX_API = shim;
export function hasFluxApi() {
  return null != shim;
}
