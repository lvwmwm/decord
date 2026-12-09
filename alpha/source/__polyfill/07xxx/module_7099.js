// Module ID: 7099
// Function ID: 7100
// Dependencies: [7100, 7046]
// Exports: useCompetingGestures

// Module 7099
import ComposedGestureName from "ComposedGestureName" /* 7046 */;
import _mod7100 from "module_7100" /* 7100 */;


export function useCompetingGestures() {
  const items = [...arguments];
  const useComposedGesture = _mod7100.useComposedGesture;
  _mod7100;
  const items1 = [ComposedGestureName.ComposedGestureName.Race, ...items];
  return useComposedGesture.apply(items1);
}
