// Module ID: 7283
// Function ID: 7284
// Dependencies: [7260, 7277, 7251]
// Exports: useFlingGesture

// Module 7283
import ComposedGestureName from "ComposedGestureName" /* 7251 */;
import _mod7260 from "module_7260" /* 7260 */;
import _mod7277 from "module_7277" /* 7277 */;

let closure_2 = {};

export function useFlingGesture(gestureHandlerProps) {
  let tmp = gestureHandlerProps;
  if (gestureHandlerProps === undefined) {
    tmp = closure_2;
  }
  const obj = _mod7260;
  const clonedAndRemappedConfig = obj.useClonedAndRemappedConfig(tmp);
  const obj2 = _mod7277;
  return obj2.useGesture(ComposedGestureName.SingleGestureName.Fling, clonedAndRemappedConfig);
}
