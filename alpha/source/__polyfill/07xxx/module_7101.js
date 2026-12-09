// Module ID: 7101
// Function ID: 7102
// Dependencies: [7100, 7046]
// Exports: useExclusiveGestures

// Module 7101
import ComposedGestureName from "ComposedGestureName" /* 7046 */;
import _mod7100 from "module_7100" /* 7100 */;


export function useExclusiveGestures() {
  const items = [...arguments];
  const useComposedGesture = _mod7100.useComposedGesture;
  _mod7100;
  const items1 = [ComposedGestureName.ComposedGestureName.Exclusive, ...items];
  const applyResult = useComposedGesture.apply(items1);
  applyResult.type = ComposedGestureName.ComposedGestureName.Exclusive;
  return applyResult;
}
