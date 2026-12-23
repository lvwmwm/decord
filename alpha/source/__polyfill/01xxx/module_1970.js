// Module ID: 1970
// Function ID: 1971
// Dependencies: [1675]
// Exports: createAnimatedPropAdapter

// Module 1970
import _mod1675 from "module_1675" /* 1675 */;

let logger;


export function createAnimatedPropAdapter(arg0, arg1) {
  logger = _mod1675.logger;
  logger.warn("`createAnimatedPropAdapter` is no longer necessary in Reanimated 4 and will be removed in next version. Please remove this call from your code and pass the adapter function directly.");
  return arg0;
}
