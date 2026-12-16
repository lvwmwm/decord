// Module ID: 1849
// Function ID: 1850
// Dependencies: [1850]
// Exports: isReducedMotionEnabledInSystem

// Module 1849
import mutablesNative from "module_1850" /* 1850 */;


export function isReducedMotionEnabledInSystem() {
  return global._REANIMATED_IS_REDUCED_MOTION;
}
export const ReducedMotionManager = mutablesNative.createReducedMotionManager(global._REANIMATED_IS_REDUCED_MOTION);
