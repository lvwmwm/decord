// Module ID: 7088
// Function ID: 7089
// Dependencies: [7086, 7032]
// Exports: useSimultaneousGestures

// Module 7088
import ComposedGestureName from "ComposedGestureName" /* 7032 */;
import _mod7086 from "module_7086" /* 7086 */;


export function useSimultaneousGestures() {
  const items = [...arguments];
  const useComposedGesture = _mod7086.useComposedGesture;
  _mod7086;
  const items1 = [ComposedGestureName.ComposedGestureName.Simultaneous, ...items];
  return useComposedGesture.apply(items1);
}
