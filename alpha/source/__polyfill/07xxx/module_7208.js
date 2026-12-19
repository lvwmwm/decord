// Module ID: 7208
// Function ID: 7209
// Dependencies: [7207, 7153]
// Exports: useExclusiveGestures

// Module 7208
import ComposedGestureName from "ComposedGestureName" /* 7153 */;
import _mod7207 from "module_7207" /* 7207 */;


export function useExclusiveGestures() {
  const items = [...arguments];
  const useComposedGesture = _mod7207.useComposedGesture;
  _mod7207;
  const items1 = [ComposedGestureName.ComposedGestureName.Exclusive, ...items];
  const applyResult = useComposedGesture.apply(items1);
  applyResult.type = ComposedGestureName.ComposedGestureName.Exclusive;
  return applyResult;
}
