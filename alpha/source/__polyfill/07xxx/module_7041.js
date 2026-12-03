// Module ID: 7041
// Function ID: 7042
// Dependencies: [7042, 6988]
// Exports: useCompetingGestures

// Module 7041
import ComposedGestureName from "ComposedGestureName" /* 6988 */;
import _mod7042 from "module_7042" /* 7042 */;


export function useCompetingGestures() {
  const items = [...arguments];
  const useComposedGesture = _mod7042.useComposedGesture;
  _mod7042;
  const items1 = [ComposedGestureName.ComposedGestureName.Race, ...items];
  return useComposedGesture.apply(items1);
}
