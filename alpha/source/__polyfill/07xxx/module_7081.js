// Module ID: 7081
// Function ID: 7082
// Dependencies: [7082, 7028]
// Exports: useCompetingGestures

// Module 7081
import ComposedGestureName from "ComposedGestureName" /* 7028 */;
import _mod7082 from "module_7082" /* 7082 */;


export function useCompetingGestures() {
  const items = [...arguments];
  const useComposedGesture = _mod7082.useComposedGesture;
  _mod7082;
  const items1 = [ComposedGestureName.ComposedGestureName.Race, ...items];
  return useComposedGesture.apply(items1);
}
