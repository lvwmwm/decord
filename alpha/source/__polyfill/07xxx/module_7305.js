// Module ID: 7305
// Function ID: 7306
// Dependencies: [7306, 7252]
// Exports: useCompetingGestures

// Module 7305
import ComposedGestureName from "ComposedGestureName" /* 7252 */;
import _mod7306 from "module_7306" /* 7306 */;


export function useCompetingGestures() {
  const items = [...arguments];
  const useComposedGesture = _mod7306.useComposedGesture;
  _mod7306;
  const items1 = [ComposedGestureName.ComposedGestureName.Race, ...items];
  return useComposedGesture.apply(items1);
}
