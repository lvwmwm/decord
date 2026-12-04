// Module ID: 7085
// Function ID: 7086
// Dependencies: [7062, 7079, 7053]
// Exports: useFlingGesture

// Module 7085
import ComposedGestureName from "ComposedGestureName" /* 7053 */;
import _mod7062 from "module_7062" /* 7062 */;
import _mod7079 from "module_7079" /* 7079 */;

let closure_2 = {};

export function useFlingGesture(gestureHandlerProps) {
  let tmp = gestureHandlerProps;
  if (gestureHandlerProps === undefined) {
    tmp = closure_2;
  }
  const obj = _mod7062;
  const clonedAndRemappedConfig = obj.useClonedAndRemappedConfig(tmp);
  const obj2 = _mod7079;
  return obj2.useGesture(ComposedGestureName.SingleGestureName.Fling, clonedAndRemappedConfig);
}
