// Module ID: 1850
// Function ID: 1851
// Dependencies: [1837]
// Exports: createReducedMotionManager

// Module 1850
import mutablesNative from "mutablesNative" /* 1837 */;


export function createReducedMotionManager(_REANIMATED_IS_REDUCED_MOTION) {
  let obj2;
  const obj = {
    jsValue: _REANIMATED_IS_REDUCED_MOTION,
    uiValue: obj2.makeMutable(_REANIMATED_IS_REDUCED_MOTION),
    setEnabled(jsValue) {
      obj.jsValue = jsValue;
      obj.uiValue.value = jsValue;
    }
  };
  obj2 = mutablesNative;
  return obj;
}
