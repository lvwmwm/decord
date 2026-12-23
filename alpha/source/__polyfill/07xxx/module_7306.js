// Module ID: 7306
// Function ID: 7307
// Dependencies: [7305, 7251]
// Exports: useExclusiveGestures

// Module 7306
import ComposedGestureName from "ComposedGestureName" /* 7251 */;
import _mod7305 from "module_7305" /* 7305 */;


export function useExclusiveGestures() {
  const items = [...arguments];
  const useComposedGesture = _mod7305.useComposedGesture;
  _mod7305;
  const items1 = [ComposedGestureName.ComposedGestureName.Exclusive, ...items];
  const applyResult = useComposedGesture.apply(items1);
  applyResult.type = ComposedGestureName.ComposedGestureName.Exclusive;
  return applyResult;
}
