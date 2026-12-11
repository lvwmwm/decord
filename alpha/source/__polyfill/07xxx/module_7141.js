// Module ID: 7141
// Function ID: 7142
// Dependencies: [7139, 7085]
// Exports: useSimultaneousGestures

// Module 7141
import ComposedGestureName from "ComposedGestureName" /* 7085 */;
import _mod7139 from "module_7139" /* 7139 */;


export function useSimultaneousGestures() {
  const items = [...arguments];
  const useComposedGesture = _mod7139.useComposedGesture;
  _mod7139;
  const items1 = [ComposedGestureName.ComposedGestureName.Simultaneous, ...items];
  return useComposedGesture.apply(items1);
}
