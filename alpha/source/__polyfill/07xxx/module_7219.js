// Module ID: 7219
// Function ID: 7220
// Dependencies: [7190, 7207, 7181]
// Exports: useNativeGesture

// Module 7219
import ComposedGestureName from "ComposedGestureName" /* 7181 */;
import _mod7190 from "module_7190" /* 7190 */;
import _mod7207 from "module_7207" /* 7207 */;

let closure_2 = {};

export function useNativeGesture(gestureHandlerProps) {
  let tmp = gestureHandlerProps;
  if (gestureHandlerProps === undefined) {
    tmp = closure_2;
  }
  const obj = _mod7190;
  const clonedAndRemappedConfig = obj.useClonedAndRemappedConfig(tmp);
  const obj2 = _mod7207;
  return obj2.useGesture(ComposedGestureName.SingleGestureName.Native, clonedAndRemappedConfig);
}
