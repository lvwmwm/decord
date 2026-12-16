// Module ID: 7211
// Function ID: 7212
// Dependencies: [7210, 7156]
// Exports: useExclusiveGestures

// Module 7211
import ComposedGestureName from "ComposedGestureName" /* 7156 */;
import _mod7210 from "module_7210" /* 7210 */;


export function useExclusiveGestures() {
  const items = [...arguments];
  const useComposedGesture = _mod7210.useComposedGesture;
  _mod7210;
  const items1 = [ComposedGestureName.ComposedGestureName.Exclusive, ...items];
  const applyResult = useComposedGesture.apply(items1);
  applyResult.type = ComposedGestureName.ComposedGestureName.Exclusive;
  return applyResult;
}
