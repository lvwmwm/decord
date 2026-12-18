// Module ID: 7139
// Function ID: 7140
// Dependencies: [7140, 7086]
// Exports: useCompetingGestures

// Module 7139
import ComposedGestureName from "ComposedGestureName" /* 7086 */;
import _mod7140 from "module_7140" /* 7140 */;


export function useCompetingGestures() {
  const items = [...arguments];
  const useComposedGesture = _mod7140.useComposedGesture;
  _mod7140;
  const items1 = [ComposedGestureName.ComposedGestureName.Race, ...items];
  return useComposedGesture.apply(items1);
}
