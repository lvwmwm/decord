// Module ID: 7142
// Function ID: 7143
// Dependencies: [7140, 7086]
// Exports: useSimultaneousGestures

// Module 7142
import ComposedGestureName from "ComposedGestureName" /* 7086 */;
import _mod7140 from "module_7140" /* 7140 */;


export function useSimultaneousGestures() {
  const items = [...arguments];
  const useComposedGesture = _mod7140.useComposedGesture;
  _mod7140;
  const items1 = [ComposedGestureName.ComposedGestureName.Simultaneous, ...items];
  return useComposedGesture.apply(items1);
}
