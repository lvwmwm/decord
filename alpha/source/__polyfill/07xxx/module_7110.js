// Module ID: 7110
// Function ID: 7111
// Dependencies: [7109, 7055]
// Exports: useExclusiveGestures

// Module 7110
import ComposedGestureName from "ComposedGestureName" /* 7055 */;
import _mod7109 from "module_7109" /* 7109 */;


export function useExclusiveGestures() {
  const items = [...arguments];
  const useComposedGesture = _mod7109.useComposedGesture;
  _mod7109;
  const items1 = [ComposedGestureName.ComposedGestureName.Exclusive, ...items];
  const applyResult = useComposedGesture.apply(items1);
  applyResult.type = ComposedGestureName.ComposedGestureName.Exclusive;
  return applyResult;
}
