// Module ID: 1968
// Function ID: 1969
// Dependencies: [1673]
// Exports: createAnimatedPropAdapter

// Module 1968
import _mod1673 from "module_1673" /* 1673 */;

let logger;


export function createAnimatedPropAdapter(arg0, arg1) {
  logger = _mod1673.logger;
  logger.warn("`createAnimatedPropAdapter` is no longer necessary in Reanimated 4 and will be removed in next version. Please remove this call from your code and pass the adapter function directly.");
  return arg0;
}
