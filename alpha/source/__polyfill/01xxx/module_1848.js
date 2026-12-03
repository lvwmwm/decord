// Module ID: 1848
// Function ID: 1849
// Dependencies: [1849]
// Exports: isReducedMotionEnabledInSystem

// Module 1848
import mutablesNative from "module_1849" /* 1849 */;


export function isReducedMotionEnabledInSystem() {
  return global._REANIMATED_IS_REDUCED_MOTION;
}
export const ReducedMotionManager = mutablesNative.createReducedMotionManager(global._REANIMATED_IS_REDUCED_MOTION);
