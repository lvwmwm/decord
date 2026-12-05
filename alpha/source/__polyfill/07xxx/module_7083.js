// Module ID: 7083
// Function ID: 7084
// Dependencies: [7082, 7028]
// Exports: useExclusiveGestures

// Module 7083
import ComposedGestureName from "ComposedGestureName" /* 7028 */;
import _mod7082 from "module_7082" /* 7082 */;


export function useExclusiveGestures() {
  const items = [...arguments];
  const useComposedGesture = _mod7082.useComposedGesture;
  _mod7082;
  const items1 = [ComposedGestureName.ComposedGestureName.Exclusive, ...items];
  const applyResult = useComposedGesture.apply(items1);
  applyResult.type = ComposedGestureName.ComposedGestureName.Exclusive;
  return applyResult;
}
