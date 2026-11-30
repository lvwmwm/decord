// Module ID: 5404
// Function ID: 5405
// Dependencies: [5375, 5392, 5366]
// Exports: useNativeGesture

// Module 5404
import ComposedGestureName from "ComposedGestureName" /* 5366 */;
import _mod5375 from "module_5375" /* 5375 */;
import _mod5392 from "module_5392" /* 5392 */;

let closure_2 = {};

export function useNativeGesture(gestureHandlerProps) {
  let tmp = gestureHandlerProps;
  if (gestureHandlerProps === undefined) {
    tmp = closure_2;
  }
  const obj = _mod5375;
  const clonedAndRemappedConfig = obj.useClonedAndRemappedConfig(tmp);
  const obj2 = _mod5392;
  return obj2.useGesture(ComposedGestureName.SingleGestureName.Native, clonedAndRemappedConfig);
}
