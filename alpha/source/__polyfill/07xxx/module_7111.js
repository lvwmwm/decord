// Module ID: 7111
// Function ID: 7112
// Dependencies: [7109, 7055]
// Exports: useSimultaneousGestures

// Module 7111
import ComposedGestureName from "ComposedGestureName" /* 7055 */;
import _mod7109 from "module_7109" /* 7109 */;


export function useSimultaneousGestures() {
  const items = [...arguments];
  const useComposedGesture = _mod7109.useComposedGesture;
  _mod7109;
  const items1 = [ComposedGestureName.ComposedGestureName.Simultaneous, ...items];
  return useComposedGesture.apply(items1);
}
