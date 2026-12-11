// Module ID: 7140
// Function ID: 7141
// Dependencies: [7139, 7085]
// Exports: useExclusiveGestures

// Module 7140
import ComposedGestureName from "ComposedGestureName" /* 7085 */;
import _mod7139 from "module_7139" /* 7139 */;


export function useExclusiveGestures() {
  const items = [...arguments];
  const useComposedGesture = _mod7139.useComposedGesture;
  _mod7139;
  const items1 = [ComposedGestureName.ComposedGestureName.Exclusive, ...items];
  const applyResult = useComposedGesture.apply(items1);
  applyResult.type = ComposedGestureName.ComposedGestureName.Exclusive;
  return applyResult;
}
