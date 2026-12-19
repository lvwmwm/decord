// Module ID: 7209
// Function ID: 7210
// Dependencies: [7207, 7153]
// Exports: useSimultaneousGestures

// Module 7209
import ComposedGestureName from "ComposedGestureName" /* 7153 */;
import _mod7207 from "module_7207" /* 7207 */;


export function useSimultaneousGestures() {
  const items = [...arguments];
  const useComposedGesture = _mod7207.useComposedGesture;
  _mod7207;
  const items1 = [ComposedGestureName.ComposedGestureName.Simultaneous, ...items];
  return useComposedGesture.apply(items1);
}
