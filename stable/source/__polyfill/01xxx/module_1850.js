// Module ID: 1850
// Function ID: 1851
// Dependencies: [1851]
// Exports: isReducedMotionEnabledInSystem

// Module 1850
import mutablesNative from "module_1851" /* 1851 */;


export function isReducedMotionEnabledInSystem() {
  return global._REANIMATED_IS_REDUCED_MOTION;
}
export const ReducedMotionManager = mutablesNative.createReducedMotionManager(global._REANIMATED_IS_REDUCED_MOTION);
