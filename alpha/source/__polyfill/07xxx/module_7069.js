// Module ID: 7069
// Function ID: 7070
// Dependencies: [7041, 7058, 7032]
// Exports: useManualGesture

// Module 7069
import ComposedGestureName from "ComposedGestureName" /* 7032 */;
import _mod7041 from "module_7041" /* 7041 */;
import _mod7058 from "module_7058" /* 7058 */;

let closure_2 = {};

export function useManualGesture(gestureHandlerProps) {
  let tmp = gestureHandlerProps;
  if (gestureHandlerProps === undefined) {
    tmp = closure_2;
  }
  const obj = _mod7041;
  const clonedAndRemappedConfig = obj.useClonedAndRemappedConfig(tmp);
  const obj2 = _mod7058;
  return obj2.useGesture(ComposedGestureName.SingleGestureName.Manual, clonedAndRemappedConfig);
}
