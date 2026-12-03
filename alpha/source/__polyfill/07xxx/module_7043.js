// Module ID: 7043
// Function ID: 7044
// Dependencies: [7042, 6988]
// Exports: useExclusiveGestures

// Module 7043
import ComposedGestureName from "ComposedGestureName" /* 6988 */;
import _mod7042 from "module_7042" /* 7042 */;


export function useExclusiveGestures() {
  const items = [...arguments];
  const useComposedGesture = _mod7042.useComposedGesture;
  _mod7042;
  const items1 = [ComposedGestureName.ComposedGestureName.Exclusive, ...items];
  const applyResult = useComposedGesture.apply(items1);
  applyResult.type = ComposedGestureName.ComposedGestureName.Exclusive;
  return applyResult;
}
