// Module ID: 7234
// Function ID: 7235
// Dependencies: [7235, 7181]
// Exports: useCompetingGestures

// Module 7234
import ComposedGestureName from "ComposedGestureName" /* 7181 */;
import _mod7235 from "module_7235" /* 7235 */;


export function useCompetingGestures() {
  const items = [...arguments];
  const useComposedGesture = _mod7235.useComposedGesture;
  _mod7235;
  const items1 = [ComposedGestureName.ComposedGestureName.Race, ...items];
  return useComposedGesture.apply(items1);
}
