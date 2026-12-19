// Module ID: 7206
// Function ID: 7207
// Dependencies: [7207, 7153]
// Exports: useCompetingGestures

// Module 7206
import ComposedGestureName from "ComposedGestureName" /* 7153 */;
import _mod7207 from "module_7207" /* 7207 */;


export function useCompetingGestures() {
  const items = [...arguments];
  const useComposedGesture = _mod7207.useComposedGesture;
  _mod7207;
  const items1 = [ComposedGestureName.ComposedGestureName.Race, ...items];
  return useComposedGesture.apply(items1);
}
