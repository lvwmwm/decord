// Module ID: 7203
// Function ID: 7204
// Dependencies: [7180, 7197, 7171]
// Exports: useFlingGesture

// Module 7203
import ComposedGestureName from "ComposedGestureName" /* 7171 */;
import _mod7180 from "module_7180" /* 7180 */;
import _mod7197 from "module_7197" /* 7197 */;

let closure_2 = {};

export function useFlingGesture(gestureHandlerProps) {
  let tmp = gestureHandlerProps;
  if (gestureHandlerProps === undefined) {
    tmp = closure_2;
  }
  const obj = _mod7180;
  const clonedAndRemappedConfig = obj.useClonedAndRemappedConfig(tmp);
  const obj2 = _mod7197;
  return obj2.useGesture(ComposedGestureName.SingleGestureName.Fling, clonedAndRemappedConfig);
}
