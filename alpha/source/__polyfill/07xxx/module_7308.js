// Module ID: 7308
// Function ID: 7309
// Dependencies: [7306, 7252]
// Exports: useSimultaneousGestures

// Module 7308
import ComposedGestureName from "ComposedGestureName" /* 7252 */;
import _mod7306 from "module_7306" /* 7306 */;


export function useSimultaneousGestures() {
  const items = [...arguments];
  const useComposedGesture = _mod7306.useComposedGesture;
  _mod7306;
  const items1 = [ComposedGestureName.ComposedGestureName.Simultaneous, ...items];
  return useComposedGesture.apply(items1);
}
