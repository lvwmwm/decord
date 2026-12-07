// Module ID: 7084
// Function ID: 7085
// Dependencies: [7083, 7029]
// Exports: useExclusiveGestures

// Module 7084
import ComposedGestureName from "ComposedGestureName" /* 7029 */;
import _mod7083 from "module_7083" /* 7083 */;


export function useExclusiveGestures() {
  const items = [...arguments];
  const useComposedGesture = _mod7083.useComposedGesture;
  _mod7083;
  const items1 = [ComposedGestureName.ComposedGestureName.Exclusive, ...items];
  const applyResult = useComposedGesture.apply(items1);
  applyResult.type = ComposedGestureName.ComposedGestureName.Exclusive;
  return applyResult;
}
