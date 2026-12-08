// Module ID: 7087
// Function ID: 7088
// Dependencies: [7086, 7032]
// Exports: useExclusiveGestures

// Module 7087
import ComposedGestureName from "ComposedGestureName" /* 7032 */;
import _mod7086 from "module_7086" /* 7086 */;


export function useExclusiveGestures() {
  const items = [...arguments];
  const useComposedGesture = _mod7086.useComposedGesture;
  _mod7086;
  const items1 = [ComposedGestureName.ComposedGestureName.Exclusive, ...items];
  const applyResult = useComposedGesture.apply(items1);
  applyResult.type = ComposedGestureName.ComposedGestureName.Exclusive;
  return applyResult;
}
