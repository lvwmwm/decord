// Module ID: 7224
// Function ID: 7225
// Dependencies: [7225, 7171]
// Exports: useCompetingGestures

// Module 7224
import ComposedGestureName from "ComposedGestureName" /* 7171 */;
import _mod7225 from "module_7225" /* 7225 */;


export function useCompetingGestures() {
  const items = [...arguments];
  const useComposedGesture = _mod7225.useComposedGesture;
  _mod7225;
  const items1 = [ComposedGestureName.ComposedGestureName.Race, ...items];
  return useComposedGesture.apply(items1);
}
