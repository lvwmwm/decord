// Module ID: 7025
// Function ID: 7026
// Dependencies: [6997, 7014, 6988]
// Exports: useManualGesture

// Module 7025
import ComposedGestureName from "ComposedGestureName" /* 6988 */;
import _mod6997 from "module_6997" /* 6997 */;
import _mod7014 from "module_7014" /* 7014 */;

let closure_2 = {};

export function useManualGesture(gestureHandlerProps) {
  let tmp = gestureHandlerProps;
  if (gestureHandlerProps === undefined) {
    tmp = closure_2;
  }
  const obj = _mod6997;
  const clonedAndRemappedConfig = obj.useClonedAndRemappedConfig(tmp);
  const obj2 = _mod7014;
  return obj2.useGesture(ComposedGestureName.SingleGestureName.Manual, clonedAndRemappedConfig);
}
