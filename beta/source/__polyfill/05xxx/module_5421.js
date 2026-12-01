// Module ID: 5421
// Function ID: 5422
// Dependencies: [5420, 5366]
// Exports: useExclusiveGestures

// Module 5421
import ComposedGestureName from "ComposedGestureName" /* 5366 */;
import _mod5420 from "module_5420" /* 5420 */;


export function useExclusiveGestures() {
  const items = [...arguments];
  const useComposedGesture = _mod5420.useComposedGesture;
  _mod5420;
  const items1 = [ComposedGestureName.ComposedGestureName.Exclusive, ...items];
  const applyResult = useComposedGesture.apply(items1);
  applyResult.type = ComposedGestureName.ComposedGestureName.Exclusive;
  return applyResult;
}
