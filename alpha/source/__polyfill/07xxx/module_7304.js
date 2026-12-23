// Module ID: 7304
// Function ID: 7305
// Dependencies: [7305, 7251]
// Exports: useCompetingGestures

// Module 7304
import ComposedGestureName from "ComposedGestureName" /* 7251 */;
import _mod7305 from "module_7305" /* 7305 */;


export function useCompetingGestures() {
  const items = [...arguments];
  const useComposedGesture = _mod7305.useComposedGesture;
  _mod7305;
  const items1 = [ComposedGestureName.ComposedGestureName.Race, ...items];
  return useComposedGesture.apply(items1);
}
