// Module ID: 5460
// Function ID: 5461
// Dependencies: [5432, 5449, 5423]
// Exports: useManualGesture

// Module 5460
import ComposedGestureName from "ComposedGestureName" /* 5423 */;
import _mod5432 from "module_5432" /* 5432 */;
import _mod5449 from "module_5449" /* 5449 */;

let closure_2 = {};

export function useManualGesture(gestureHandlerProps) {
  let tmp = gestureHandlerProps;
  if (gestureHandlerProps === undefined) {
    tmp = closure_2;
  }
  const obj = _mod5432;
  const clonedAndRemappedConfig = obj.useClonedAndRemappedConfig(tmp);
  const obj2 = _mod5449;
  return obj2.useGesture(ComposedGestureName.SingleGestureName.Manual, clonedAndRemappedConfig);
}
