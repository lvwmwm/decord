// Module ID: 7141
// Function ID: 7142
// Dependencies: [7140, 7086]
// Exports: useExclusiveGestures

// Module 7141
import ComposedGestureName from "ComposedGestureName" /* 7086 */;
import _mod7140 from "module_7140" /* 7140 */;


export function useExclusiveGestures() {
  const items = [...arguments];
  const useComposedGesture = _mod7140.useComposedGesture;
  _mod7140;
  const items1 = [ComposedGestureName.ComposedGestureName.Exclusive, ...items];
  const applyResult = useComposedGesture.apply(items1);
  applyResult.type = ComposedGestureName.ComposedGestureName.Exclusive;
  return applyResult;
}
