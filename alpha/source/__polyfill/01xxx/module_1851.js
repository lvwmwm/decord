// Module ID: 1851
// Function ID: 1852
// Dependencies: [1852]
// Exports: isReducedMotionEnabledInSystem

// Module 1851
import mutablesNative from "module_1852" /* 1852 */;


export function isReducedMotionEnabledInSystem() {
  return global._REANIMATED_IS_REDUCED_MOTION;
}
export const ReducedMotionManager = mutablesNative.createReducedMotionManager(global._REANIMATED_IS_REDUCED_MOTION);
