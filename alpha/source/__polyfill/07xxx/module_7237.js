// Module ID: 7237
// Function ID: 7238
// Dependencies: [7235, 7181]
// Exports: useSimultaneousGestures

// Module 7237
import ComposedGestureName from "ComposedGestureName" /* 7181 */;
import _mod7235 from "module_7235" /* 7235 */;


export function useSimultaneousGestures() {
  const items = [...arguments];
  const useComposedGesture = _mod7235.useComposedGesture;
  _mod7235;
  const items1 = [ComposedGestureName.ComposedGestureName.Simultaneous, ...items];
  return useComposedGesture.apply(items1);
}
