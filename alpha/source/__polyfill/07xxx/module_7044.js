// Module ID: 7044
// Function ID: 7045
// Dependencies: [7042, 6988]
// Exports: useSimultaneousGestures

// Module 7044
import ComposedGestureName from "ComposedGestureName" /* 6988 */;
import _mod7042 from "module_7042" /* 7042 */;


export function useSimultaneousGestures() {
  const items = [...arguments];
  const useComposedGesture = _mod7042.useComposedGesture;
  _mod7042;
  const items1 = [ComposedGestureName.ComposedGestureName.Simultaneous, ...items];
  return useComposedGesture.apply(items1);
}
