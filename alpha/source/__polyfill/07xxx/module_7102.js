// Module ID: 7102
// Function ID: 7103
// Dependencies: [7100, 7046]
// Exports: useSimultaneousGestures

// Module 7102
import ComposedGestureName from "ComposedGestureName" /* 7046 */;
import _mod7100 from "module_7100" /* 7100 */;


export function useSimultaneousGestures() {
  const items = [...arguments];
  const useComposedGesture = _mod7100.useComposedGesture;
  _mod7100;
  const items1 = [ComposedGestureName.ComposedGestureName.Simultaneous, ...items];
  return useComposedGesture.apply(items1);
}
