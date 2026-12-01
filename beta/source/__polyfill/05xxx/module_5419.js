// Module ID: 5419
// Function ID: 5420
// Dependencies: [5420, 5366]
// Exports: useCompetingGestures

// Module 5419
import ComposedGestureName from "ComposedGestureName" /* 5366 */;
import _mod5420 from "module_5420" /* 5420 */;


export function useCompetingGestures() {
  const items = [...arguments];
  const useComposedGesture = _mod5420.useComposedGesture;
  _mod5420;
  const items1 = [ComposedGestureName.ComposedGestureName.Race, ...items];
  return useComposedGesture.apply(items1);
}
