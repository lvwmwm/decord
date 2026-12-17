// Module ID: 7227
// Function ID: 7228
// Dependencies: [7225, 7171]
// Exports: useSimultaneousGestures

// Module 7227
import ComposedGestureName from "ComposedGestureName" /* 7171 */;
import _mod7225 from "module_7225" /* 7225 */;


export function useSimultaneousGestures() {
  const items = [...arguments];
  const useComposedGesture = _mod7225.useComposedGesture;
  _mod7225;
  const items1 = [ComposedGestureName.ComposedGestureName.Simultaneous, ...items];
  return useComposedGesture.apply(items1);
}
