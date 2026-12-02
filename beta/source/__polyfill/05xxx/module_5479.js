// Module ID: 5479
// Function ID: 5480
// Dependencies: [5477, 5423]
// Exports: useSimultaneousGestures

// Module 5479
import ComposedGestureName from "ComposedGestureName" /* 5423 */;
import _mod5477 from "module_5477" /* 5477 */;


export function useSimultaneousGestures() {
  const items = [...arguments];
  const useComposedGesture = _mod5477.useComposedGesture;
  _mod5477;
  const items1 = [ComposedGestureName.ComposedGestureName.Simultaneous, ...items];
  return useComposedGesture.apply(items1);
}
