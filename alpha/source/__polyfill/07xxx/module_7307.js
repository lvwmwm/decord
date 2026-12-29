// Module ID: 7307
// Function ID: 7308
// Dependencies: [7306, 7252]
// Exports: useExclusiveGestures

// Module 7307
import ComposedGestureName from "ComposedGestureName" /* 7252 */;
import _mod7306 from "module_7306" /* 7306 */;


export function useExclusiveGestures() {
  const items = [...arguments];
  const useComposedGesture = _mod7306.useComposedGesture;
  _mod7306;
  const items1 = [ComposedGestureName.ComposedGestureName.Exclusive, ...items];
  const applyResult = useComposedGesture.apply(items1);
  applyResult.type = ComposedGestureName.ComposedGestureName.Exclusive;
  return applyResult;
}
