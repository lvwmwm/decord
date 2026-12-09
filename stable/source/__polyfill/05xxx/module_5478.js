// Module ID: 5478
// Function ID: 5479
// Dependencies: [5477, 5423]
// Exports: useExclusiveGestures

// Module 5478
import ComposedGestureName from "ComposedGestureName" /* 5423 */;
import _mod5477 from "module_5477" /* 5477 */;


export function useExclusiveGestures() {
  const items = [...arguments];
  const useComposedGesture = _mod5477.useComposedGesture;
  _mod5477;
  const items1 = [ComposedGestureName.ComposedGestureName.Exclusive, ...items];
  const applyResult = useComposedGesture.apply(items1);
  applyResult.type = ComposedGestureName.ComposedGestureName.Exclusive;
  return applyResult;
}
