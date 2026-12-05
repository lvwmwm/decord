// Module ID: 7108
// Function ID: 7109
// Dependencies: [7109, 7055]
// Exports: useCompetingGestures

// Module 7108
import ComposedGestureName from "ComposedGestureName" /* 7055 */;
import _mod7109 from "module_7109" /* 7109 */;


export function useCompetingGestures() {
  const items = [...arguments];
  const useComposedGesture = _mod7109.useComposedGesture;
  _mod7109;
  const items1 = [ComposedGestureName.ComposedGestureName.Race, ...items];
  return useComposedGesture.apply(items1);
}
