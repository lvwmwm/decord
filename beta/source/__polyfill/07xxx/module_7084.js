// Module ID: 7084
// Function ID: 7085
// Dependencies: [7085, 7031]
// Exports: useCompetingGestures

// Module 7084
import ComposedGestureName from "ComposedGestureName" /* 7031 */;
import _mod7085 from "module_7085" /* 7085 */;


export function useCompetingGestures() {
  const items = [...arguments];
  const useComposedGesture = _mod7085.useComposedGesture;
  _mod7085;
  const items1 = [ComposedGestureName.ComposedGestureName.Race, ...items];
  return useComposedGesture.apply(items1);
}
