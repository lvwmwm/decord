// Module ID: 7087
// Function ID: 7088
// Dependencies: [7085, 7031]
// Exports: useSimultaneousGestures

// Module 7087
import ComposedGestureName from "ComposedGestureName" /* 7031 */;
import _mod7085 from "module_7085" /* 7085 */;


export function useSimultaneousGestures() {
  const items = [...arguments];
  const useComposedGesture = _mod7085.useComposedGesture;
  _mod7085;
  const items1 = [ComposedGestureName.ComposedGestureName.Simultaneous, ...items];
  return useComposedGesture.apply(items1);
}
