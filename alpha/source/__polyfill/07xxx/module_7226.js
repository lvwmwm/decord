// Module ID: 7226
// Function ID: 7227
// Dependencies: [7225, 7171]
// Exports: useExclusiveGestures

// Module 7226
import ComposedGestureName from "ComposedGestureName" /* 7171 */;
import _mod7225 from "module_7225" /* 7225 */;


export function useExclusiveGestures() {
  const items = [...arguments];
  const useComposedGesture = _mod7225.useComposedGesture;
  _mod7225;
  const items1 = [ComposedGestureName.ComposedGestureName.Exclusive, ...items];
  const applyResult = useComposedGesture.apply(items1);
  applyResult.type = ComposedGestureName.ComposedGestureName.Exclusive;
  return applyResult;
}
