// Module ID: 7085
// Function ID: 7086
// Dependencies: [7086, 7032]
// Exports: useCompetingGestures

// Module 7085
import ComposedGestureName from "ComposedGestureName" /* 7032 */;
import _mod7086 from "module_7086" /* 7086 */;


export function useCompetingGestures() {
  const items = [...arguments];
  const useComposedGesture = _mod7086.useComposedGesture;
  _mod7086;
  const items1 = [ComposedGestureName.ComposedGestureName.Race, ...items];
  return useComposedGesture.apply(items1);
}
