// Module ID: 7109
// Function ID: 7110
// Dependencies: [7107, 7053]
// Exports: useSimultaneousGestures

// Module 7109
import ComposedGestureName from "ComposedGestureName" /* 7053 */;
import _mod7107 from "module_7107" /* 7107 */;


export function useSimultaneousGestures() {
  const items = [...arguments];
  const useComposedGesture = _mod7107.useComposedGesture;
  _mod7107;
  const items1 = [ComposedGestureName.ComposedGestureName.Simultaneous, ...items];
  return useComposedGesture.apply(items1);
}
