// Module ID: 7090
// Function ID: 7091
// Dependencies: [7062, 7079, 7053]
// Exports: useManualGesture

// Module 7090
import ComposedGestureName from "ComposedGestureName" /* 7053 */;
import _mod7062 from "module_7062" /* 7062 */;
import _mod7079 from "module_7079" /* 7079 */;

let closure_2 = {};

export function useManualGesture(gestureHandlerProps) {
  let tmp = gestureHandlerProps;
  if (gestureHandlerProps === undefined) {
    tmp = closure_2;
  }
  const obj = _mod7062;
  const clonedAndRemappedConfig = obj.useClonedAndRemappedConfig(tmp);
  const obj2 = _mod7079;
  return obj2.useGesture(ComposedGestureName.SingleGestureName.Manual, clonedAndRemappedConfig);
}
