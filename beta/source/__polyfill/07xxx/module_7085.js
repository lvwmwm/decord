// Module ID: 7085
// Function ID: 7086
// Dependencies: [7083, 7029]
// Exports: useSimultaneousGestures

// Module 7085
import ComposedGestureName from "ComposedGestureName" /* 7029 */;
import _mod7083 from "module_7083" /* 7083 */;


export function useSimultaneousGestures() {
  const items = [...arguments];
  const useComposedGesture = _mod7083.useComposedGesture;
  _mod7083;
  const items1 = [ComposedGestureName.ComposedGestureName.Simultaneous, ...items];
  return useComposedGesture.apply(items1);
}
