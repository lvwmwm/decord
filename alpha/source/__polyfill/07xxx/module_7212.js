// Module ID: 7212
// Function ID: 7213
// Dependencies: [7210, 7156]
// Exports: useSimultaneousGestures

// Module 7212
import ComposedGestureName from "ComposedGestureName" /* 7156 */;
import _mod7210 from "module_7210" /* 7210 */;


export function useSimultaneousGestures() {
  const items = [...arguments];
  const useComposedGesture = _mod7210.useComposedGesture;
  _mod7210;
  const items1 = [ComposedGestureName.ComposedGestureName.Simultaneous, ...items];
  return useComposedGesture.apply(items1);
}
