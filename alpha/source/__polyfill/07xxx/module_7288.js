// Module ID: 7288
// Function ID: 7289
// Dependencies: [7260, 7277, 7251]
// Exports: useManualGesture

// Module 7288
import ComposedGestureName from "ComposedGestureName" /* 7251 */;
import _mod7260 from "module_7260" /* 7260 */;
import _mod7277 from "module_7277" /* 7277 */;

let closure_2 = {};

export function useManualGesture(gestureHandlerProps) {
  let tmp = gestureHandlerProps;
  if (gestureHandlerProps === undefined) {
    tmp = closure_2;
  }
  const obj = _mod7260;
  const clonedAndRemappedConfig = obj.useClonedAndRemappedConfig(tmp);
  const obj2 = _mod7277;
  return obj2.useGesture(ComposedGestureName.SingleGestureName.Manual, clonedAndRemappedConfig);
}
