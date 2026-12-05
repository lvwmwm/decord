// Module ID: 7092
// Function ID: 7093
// Dependencies: [7064, 7081, 7055]
// Exports: useManualGesture

// Module 7092
import ComposedGestureName from "ComposedGestureName" /* 7055 */;
import _mod7064 from "module_7064" /* 7064 */;
import _mod7081 from "module_7081" /* 7081 */;

let closure_2 = {};

export function useManualGesture(gestureHandlerProps) {
  let tmp = gestureHandlerProps;
  if (gestureHandlerProps === undefined) {
    tmp = closure_2;
  }
  const obj = _mod7064;
  const clonedAndRemappedConfig = obj.useClonedAndRemappedConfig(tmp);
  const obj2 = _mod7081;
  return obj2.useGesture(ComposedGestureName.SingleGestureName.Manual, clonedAndRemappedConfig);
}
