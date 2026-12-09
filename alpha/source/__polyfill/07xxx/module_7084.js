// Module ID: 7084
// Function ID: 7085
// Dependencies: [7055, 7072, 7046]
// Exports: useNativeGesture

// Module 7084
import ComposedGestureName from "ComposedGestureName" /* 7046 */;
import _mod7055 from "module_7055" /* 7055 */;
import _mod7072 from "module_7072" /* 7072 */;

let closure_2 = {};

export function useNativeGesture(gestureHandlerProps) {
  let tmp = gestureHandlerProps;
  if (gestureHandlerProps === undefined) {
    tmp = closure_2;
  }
  const obj = _mod7055;
  const clonedAndRemappedConfig = obj.useClonedAndRemappedConfig(tmp);
  const obj2 = _mod7072;
  return obj2.useGesture(ComposedGestureName.SingleGestureName.Native, clonedAndRemappedConfig);
}
