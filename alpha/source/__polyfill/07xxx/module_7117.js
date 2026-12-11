// Module ID: 7117
// Function ID: 7118
// Dependencies: [7094, 7111, 7085]
// Exports: useFlingGesture

// Module 7117
import ComposedGestureName from "ComposedGestureName" /* 7085 */;
import _mod7094 from "module_7094" /* 7094 */;
import _mod7111 from "module_7111" /* 7111 */;

let closure_2 = {};

export function useFlingGesture(gestureHandlerProps) {
  let tmp = gestureHandlerProps;
  if (gestureHandlerProps === undefined) {
    tmp = closure_2;
  }
  const obj = _mod7094;
  const clonedAndRemappedConfig = obj.useClonedAndRemappedConfig(tmp);
  const obj2 = _mod7111;
  return obj2.useGesture(ComposedGestureName.SingleGestureName.Fling, clonedAndRemappedConfig);
}
