// Module ID: 7208
// Function ID: 7209
// Dependencies: [7180, 7197, 7171]
// Exports: useManualGesture

// Module 7208
import ComposedGestureName from "ComposedGestureName" /* 7171 */;
import _mod7180 from "module_7180" /* 7180 */;
import _mod7197 from "module_7197" /* 7197 */;

let closure_2 = {};

export function useManualGesture(gestureHandlerProps) {
  let tmp = gestureHandlerProps;
  if (gestureHandlerProps === undefined) {
    tmp = closure_2;
  }
  const obj = _mod7180;
  const clonedAndRemappedConfig = obj.useClonedAndRemappedConfig(tmp);
  const obj2 = _mod7197;
  return obj2.useGesture(ComposedGestureName.SingleGestureName.Manual, clonedAndRemappedConfig);
}
