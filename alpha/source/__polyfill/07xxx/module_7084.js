// Module ID: 7084
// Function ID: 7085
// Dependencies: [7082, 7028]
// Exports: useSimultaneousGestures

// Module 7084
import ComposedGestureName from "ComposedGestureName" /* 7028 */;
import _mod7082 from "module_7082" /* 7082 */;


export function useSimultaneousGestures() {
  const items = [...arguments];
  const useComposedGesture = _mod7082.useComposedGesture;
  _mod7082;
  const items1 = [ComposedGestureName.ComposedGestureName.Simultaneous, ...items];
  return useComposedGesture.apply(items1);
}
