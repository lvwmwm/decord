// Module ID: 7108
// Function ID: 7109
// Dependencies: [7107, 7053]
// Exports: useExclusiveGestures

// Module 7108
import ComposedGestureName from "ComposedGestureName" /* 7053 */;
import _mod7107 from "module_7107" /* 7107 */;


export function useExclusiveGestures() {
  const items = [...arguments];
  const useComposedGesture = _mod7107.useComposedGesture;
  _mod7107;
  const items1 = [ComposedGestureName.ComposedGestureName.Exclusive, ...items];
  const applyResult = useComposedGesture.apply(items1);
  applyResult.type = ComposedGestureName.ComposedGestureName.Exclusive;
  return applyResult;
}
