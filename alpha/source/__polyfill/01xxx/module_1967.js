// Module ID: 1967
// Function ID: 1968
// Dependencies: [1672]
// Exports: createAnimatedPropAdapter

// Module 1967
import _mod1672 from "module_1672" /* 1672 */;

let logger;


export function createAnimatedPropAdapter(arg0, arg1) {
  logger = _mod1672.logger;
  logger.warn("`createAnimatedPropAdapter` is no longer necessary in Reanimated 4 and will be removed in next version. Please remove this call from your code and pass the adapter function directly.");
  return arg0;
}
