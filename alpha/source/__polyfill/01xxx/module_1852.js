// Module ID: 1852
// Function ID: 1853
// Dependencies: [1853]
// Exports: isReducedMotionEnabledInSystem

// Module 1852
import mutablesNative from "module_1853" /* 1853 */;


export function isReducedMotionEnabledInSystem() {
  return global._REANIMATED_IS_REDUCED_MOTION;
}
export const ReducedMotionManager = mutablesNative.createReducedMotionManager(global._REANIMATED_IS_REDUCED_MOTION);
