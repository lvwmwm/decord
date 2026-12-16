// Module ID: 7194
// Function ID: 7195
// Dependencies: [7165, 7182, 7156]
// Exports: useNativeGesture

// Module 7194
import ComposedGestureName from "ComposedGestureName" /* 7156 */;
import _mod7165 from "module_7165" /* 7165 */;
import _mod7182 from "module_7182" /* 7182 */;

let closure_2 = {};

export function useNativeGesture(gestureHandlerProps) {
  let tmp = gestureHandlerProps;
  if (gestureHandlerProps === undefined) {
    tmp = closure_2;
  }
  const obj = _mod7165;
  const clonedAndRemappedConfig = obj.useClonedAndRemappedConfig(tmp);
  const obj2 = _mod7182;
  return obj2.useGesture(ComposedGestureName.SingleGestureName.Native, clonedAndRemappedConfig);
}
