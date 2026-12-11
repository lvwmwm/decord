// Module ID: 7118
// Function ID: 7119
// Dependencies: [7089, 7106, 7080]
// Exports: useNativeGesture

// Module 7118
import ComposedGestureName from "ComposedGestureName" /* 7080 */;
import _mod7089 from "module_7089" /* 7089 */;
import _mod7106 from "module_7106" /* 7106 */;

let closure_2 = {};

export function useNativeGesture(gestureHandlerProps) {
  let tmp = gestureHandlerProps;
  if (gestureHandlerProps === undefined) {
    tmp = closure_2;
  }
  const obj = _mod7089;
  const clonedAndRemappedConfig = obj.useClonedAndRemappedConfig(tmp);
  const obj2 = _mod7106;
  return obj2.useGesture(ComposedGestureName.SingleGestureName.Native, clonedAndRemappedConfig);
}
