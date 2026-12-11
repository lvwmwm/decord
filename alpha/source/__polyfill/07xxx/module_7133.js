// Module ID: 7133
// Function ID: 7134
// Dependencies: [7134, 7080]
// Exports: useCompetingGestures

// Module 7133
import ComposedGestureName from "ComposedGestureName" /* 7080 */;
import _mod7134 from "module_7134" /* 7134 */;


export function useCompetingGestures() {
  const items = [...arguments];
  const useComposedGesture = _mod7134.useComposedGesture;
  _mod7134;
  const items1 = [ComposedGestureName.ComposedGestureName.Race, ...items];
  return useComposedGesture.apply(items1);
}
