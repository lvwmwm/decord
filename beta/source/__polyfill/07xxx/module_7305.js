// Module ID: 7305
// Function ID: 7306
// Dependencies: [7303, 7249]
// Exports: useSimultaneousGestures

// Module 7305
import ComposedGestureName from "ComposedGestureName" /* 7249 */;
import _mod7303 from "module_7303" /* 7303 */;


export function useSimultaneousGestures() {
  const items = [...arguments];
  const useComposedGesture = _mod7303.useComposedGesture;
  _mod7303;
  const items1 = [ComposedGestureName.ComposedGestureName.Simultaneous, ...items];
  return useComposedGesture.apply(items1);
}
