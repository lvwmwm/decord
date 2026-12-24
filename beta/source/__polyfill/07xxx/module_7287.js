// Module ID: 7287
// Function ID: 7288
// Dependencies: [7258, 7275, 7249]
// Exports: useNativeGesture

// Module 7287
import ComposedGestureName from "ComposedGestureName" /* 7249 */;
import _mod7258 from "module_7258" /* 7258 */;
import _mod7275 from "module_7275" /* 7275 */;

let closure_2 = {};

export function useNativeGesture(gestureHandlerProps) {
  let tmp = gestureHandlerProps;
  if (gestureHandlerProps === undefined) {
    tmp = closure_2;
  }
  const obj = _mod7258;
  const clonedAndRemappedConfig = obj.useClonedAndRemappedConfig(tmp);
  const obj2 = _mod7275;
  return obj2.useGesture(ComposedGestureName.SingleGestureName.Native, clonedAndRemappedConfig);
}
