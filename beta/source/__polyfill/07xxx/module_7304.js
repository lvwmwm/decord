// Module ID: 7304
// Function ID: 7305
// Dependencies: [7303, 7249]
// Exports: useExclusiveGestures

// Module 7304
import ComposedGestureName from "ComposedGestureName" /* 7249 */;
import _mod7303 from "module_7303" /* 7303 */;


export function useExclusiveGestures() {
  const items = [...arguments];
  const useComposedGesture = _mod7303.useComposedGesture;
  _mod7303;
  const items1 = [ComposedGestureName.ComposedGestureName.Exclusive, ...items];
  const applyResult = useComposedGesture.apply(items1);
  applyResult.type = ComposedGestureName.ComposedGestureName.Exclusive;
  return applyResult;
}
