// Module ID: 7135
// Function ID: 7136
// Dependencies: [7134, 7080]
// Exports: useExclusiveGestures

// Module 7135
import ComposedGestureName from "ComposedGestureName" /* 7080 */;
import _mod7134 from "module_7134" /* 7134 */;


export function useExclusiveGestures() {
  const items = [...arguments];
  const useComposedGesture = _mod7134.useComposedGesture;
  _mod7134;
  const items1 = [ComposedGestureName.ComposedGestureName.Exclusive, ...items];
  const applyResult = useComposedGesture.apply(items1);
  applyResult.type = ComposedGestureName.ComposedGestureName.Exclusive;
  return applyResult;
}
