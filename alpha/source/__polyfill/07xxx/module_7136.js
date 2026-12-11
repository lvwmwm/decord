// Module ID: 7136
// Function ID: 7137
// Dependencies: [7134, 7080]
// Exports: useSimultaneousGestures

// Module 7136
import ComposedGestureName from "ComposedGestureName" /* 7080 */;
import _mod7134 from "module_7134" /* 7134 */;


export function useSimultaneousGestures() {
  const items = [...arguments];
  const useComposedGesture = _mod7134.useComposedGesture;
  _mod7134;
  const items1 = [ComposedGestureName.ComposedGestureName.Simultaneous, ...items];
  return useComposedGesture.apply(items1);
}
