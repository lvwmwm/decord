// Module ID: 7236
// Function ID: 7237
// Dependencies: [7235, 7181]
// Exports: useExclusiveGestures

// Module 7236
import ComposedGestureName from "ComposedGestureName" /* 7181 */;
import _mod7235 from "module_7235" /* 7235 */;


export function useExclusiveGestures() {
  const items = [...arguments];
  const useComposedGesture = _mod7235.useComposedGesture;
  _mod7235;
  const items1 = [ComposedGestureName.ComposedGestureName.Exclusive, ...items];
  const applyResult = useComposedGesture.apply(items1);
  applyResult.type = ComposedGestureName.ComposedGestureName.Exclusive;
  return applyResult;
}
