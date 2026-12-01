// Module ID: 5422
// Function ID: 5423
// Dependencies: [5420, 5366]
// Exports: useSimultaneousGestures

// Module 5422
import ComposedGestureName from "ComposedGestureName" /* 5366 */;
import _mod5420 from "module_5420" /* 5420 */;


export function useSimultaneousGestures() {
  const items = [...arguments];
  const useComposedGesture = _mod5420.useComposedGesture;
  _mod5420;
  const items1 = [ComposedGestureName.ComposedGestureName.Simultaneous, ...items];
  return useComposedGesture.apply(items1);
}
