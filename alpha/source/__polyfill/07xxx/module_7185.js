// Module ID: 7185
// Function ID: 7186
// Dependencies: [7162, 7179, 7153]
// Exports: useFlingGesture

// Module 7185
import ComposedGestureName from "ComposedGestureName" /* 7153 */;
import _mod7162 from "module_7162" /* 7162 */;
import _mod7179 from "module_7179" /* 7179 */;

let closure_2 = {};

export function useFlingGesture(gestureHandlerProps) {
  let tmp = gestureHandlerProps;
  if (gestureHandlerProps === undefined) {
    tmp = closure_2;
  }
  const obj = _mod7162;
  const clonedAndRemappedConfig = obj.useClonedAndRemappedConfig(tmp);
  const obj2 = _mod7179;
  return obj2.useGesture(ComposedGestureName.SingleGestureName.Fling, clonedAndRemappedConfig);
}
