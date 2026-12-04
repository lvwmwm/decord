// Module ID: 7106
// Function ID: 7107
// Dependencies: [7107, 7053]
// Exports: useCompetingGestures

// Module 7106
import ComposedGestureName from "ComposedGestureName" /* 7053 */;
import _mod7107 from "module_7107" /* 7107 */;


export function useCompetingGestures() {
  const items = [...arguments];
  const useComposedGesture = _mod7107.useComposedGesture;
  _mod7107;
  const items1 = [ComposedGestureName.ComposedGestureName.Race, ...items];
  return useComposedGesture.apply(items1);
}
