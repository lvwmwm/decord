// Module ID: 5476
// Function ID: 5477
// Dependencies: [5477, 5423]
// Exports: useCompetingGestures

// Module 5476
import ComposedGestureName from "ComposedGestureName" /* 5423 */;
import _mod5477 from "module_5477" /* 5477 */;


export function useCompetingGestures() {
  const items = [...arguments];
  const useComposedGesture = _mod5477.useComposedGesture;
  _mod5477;
  const items1 = [ComposedGestureName.ComposedGestureName.Race, ...items];
  return useComposedGesture.apply(items1);
}
