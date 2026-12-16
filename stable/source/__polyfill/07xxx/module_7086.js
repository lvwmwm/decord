// Module ID: 7086
// Function ID: 7087
// Dependencies: [7085, 7031]
// Exports: useExclusiveGestures

// Module 7086
import ComposedGestureName from "ComposedGestureName" /* 7031 */;
import _mod7085 from "module_7085" /* 7085 */;


export function useExclusiveGestures() {
  const items = [...arguments];
  const useComposedGesture = _mod7085.useComposedGesture;
  _mod7085;
  const items1 = [ComposedGestureName.ComposedGestureName.Exclusive, ...items];
  const applyResult = useComposedGesture.apply(items1);
  applyResult.type = ComposedGestureName.ComposedGestureName.Exclusive;
  return applyResult;
}
