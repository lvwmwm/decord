// Module ID: 7124
// Function ID: 7125
// Dependencies: [7095, 7112, 7086]
// Exports: useNativeGesture

// Module 7124
import ComposedGestureName from "ComposedGestureName" /* 7086 */;
import _mod7095 from "module_7095" /* 7095 */;
import _mod7112 from "module_7112" /* 7112 */;

let closure_2 = {};

export function useNativeGesture(gestureHandlerProps) {
  let tmp = gestureHandlerProps;
  if (gestureHandlerProps === undefined) {
    tmp = closure_2;
  }
  const obj = _mod7095;
  const clonedAndRemappedConfig = obj.useClonedAndRemappedConfig(tmp);
  const obj2 = _mod7112;
  return obj2.useGesture(ComposedGestureName.SingleGestureName.Native, clonedAndRemappedConfig);
}
