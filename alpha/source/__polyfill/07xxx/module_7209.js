// Module ID: 7209
// Function ID: 7210
// Dependencies: [7210, 7156]
// Exports: useCompetingGestures

// Module 7209
import ComposedGestureName from "ComposedGestureName" /* 7156 */;
import _mod7210 from "module_7210" /* 7210 */;


export function useCompetingGestures() {
  const items = [...arguments];
  const useComposedGesture = _mod7210.useComposedGesture;
  _mod7210;
  const items1 = [ComposedGestureName.ComposedGestureName.Race, ...items];
  return useComposedGesture.apply(items1);
}
