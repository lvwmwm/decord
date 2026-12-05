// Module ID: 7066
// Function ID: 7067
// Dependencies: [7037, 7054, 7028]
// Exports: useNativeGesture

// Module 7066
import ComposedGestureName from "ComposedGestureName" /* 7028 */;
import _mod7037 from "module_7037" /* 7037 */;
import _mod7054 from "module_7054" /* 7054 */;

let closure_2 = {};

export function useNativeGesture(gestureHandlerProps) {
  let tmp = gestureHandlerProps;
  if (gestureHandlerProps === undefined) {
    tmp = closure_2;
  }
  const obj = _mod7037;
  const clonedAndRemappedConfig = obj.useClonedAndRemappedConfig(tmp);
  const obj2 = _mod7054;
  return obj2.useGesture(ComposedGestureName.SingleGestureName.Native, clonedAndRemappedConfig);
}
