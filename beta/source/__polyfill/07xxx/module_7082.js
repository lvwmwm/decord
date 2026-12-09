// Module ID: 7082
// Function ID: 7083
// Dependencies: [7083, 7029]
// Exports: useCompetingGestures

// Module 7082
import ComposedGestureName from "ComposedGestureName" /* 7029 */;
import _mod7083 from "module_7083" /* 7083 */;


export function useCompetingGestures() {
  const items = [...arguments];
  const useComposedGesture = _mod7083.useComposedGesture;
  _mod7083;
  const items1 = [ComposedGestureName.ComposedGestureName.Race, ...items];
  return useComposedGesture.apply(items1);
}
