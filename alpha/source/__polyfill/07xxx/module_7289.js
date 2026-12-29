// Module ID: 7289
// Function ID: 7290
// Dependencies: [7261, 7278, 7252]
// Exports: useManualGesture

// Module 7289
import ComposedGestureName from "ComposedGestureName" /* 7252 */;
import _mod7261 from "module_7261" /* 7261 */;
import _mod7278 from "module_7278" /* 7278 */;

let closure_2 = {};

export function useManualGesture(gestureHandlerProps) {
  let tmp = gestureHandlerProps;
  if (gestureHandlerProps === undefined) {
    tmp = closure_2;
  }
  const obj = _mod7261;
  const clonedAndRemappedConfig = obj.useClonedAndRemappedConfig(tmp);
  const obj2 = _mod7278;
  return obj2.useGesture(ComposedGestureName.SingleGestureName.Manual, clonedAndRemappedConfig);
}
