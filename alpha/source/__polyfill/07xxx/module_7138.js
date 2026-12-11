// Module ID: 7138
// Function ID: 7139
// Dependencies: [7139, 7085]
// Exports: useCompetingGestures

// Module 7138
import ComposedGestureName from "ComposedGestureName" /* 7085 */;
import _mod7139 from "module_7139" /* 7139 */;


export function useCompetingGestures() {
  const items = [...arguments];
  const useComposedGesture = _mod7139.useComposedGesture;
  _mod7139;
  const items1 = [ComposedGestureName.ComposedGestureName.Race, ...items];
  return useComposedGesture.apply(items1);
}
