// Module ID: 7302
// Function ID: 7303
// Dependencies: [7303, 7249]
// Exports: useCompetingGestures

// Module 7302
import ComposedGestureName from "ComposedGestureName" /* 7249 */;
import _mod7303 from "module_7303" /* 7303 */;


export function useCompetingGestures() {
  const items = [...arguments];
  const useComposedGesture = _mod7303.useComposedGesture;
  _mod7303;
  const items1 = [ComposedGestureName.ComposedGestureName.Race, ...items];
  return useComposedGesture.apply(items1);
}
