// Module ID: 7061
// Function ID: 7062
// Dependencies: [7038, 7055, 7029]
// Exports: useFlingGesture

// Module 7061
import ComposedGestureName from "ComposedGestureName" /* 7029 */;
import _mod7038 from "module_7038" /* 7038 */;
import _mod7055 from "module_7055" /* 7055 */;

let closure_2 = {};

export function useFlingGesture(gestureHandlerProps) {
  let tmp = gestureHandlerProps;
  if (gestureHandlerProps === undefined) {
    tmp = closure_2;
  }
  const obj = _mod7038;
  const clonedAndRemappedConfig = obj.useClonedAndRemappedConfig(tmp);
  const obj2 = _mod7055;
  return obj2.useGesture(ComposedGestureName.SingleGestureName.Fling, clonedAndRemappedConfig);
}
