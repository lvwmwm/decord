// Module ID: 7068
// Function ID: 7069
// Dependencies: [7040, 7057, 7031]
// Exports: useManualGesture

// Module 7068
import ComposedGestureName from "ComposedGestureName" /* 7031 */;
import _mod7040 from "module_7040" /* 7040 */;
import _mod7057 from "module_7057" /* 7057 */;

let closure_2 = {};

export function useManualGesture(gestureHandlerProps) {
  let tmp = gestureHandlerProps;
  if (gestureHandlerProps === undefined) {
    tmp = closure_2;
  }
  const obj = _mod7040;
  const clonedAndRemappedConfig = obj.useClonedAndRemappedConfig(tmp);
  const obj2 = _mod7057;
  return obj2.useGesture(ComposedGestureName.SingleGestureName.Manual, clonedAndRemappedConfig);
}
