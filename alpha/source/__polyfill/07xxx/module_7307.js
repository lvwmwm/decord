// Module ID: 7307
// Function ID: 7308
// Dependencies: [7305, 7251]
// Exports: useSimultaneousGestures

// Module 7307
import ComposedGestureName from "ComposedGestureName" /* 7251 */;
import _mod7305 from "module_7305" /* 7305 */;


export function useSimultaneousGestures() {
  const items = [...arguments];
  const useComposedGesture = _mod7305.useComposedGesture;
  _mod7305;
  const items1 = [ComposedGestureName.ComposedGestureName.Simultaneous, ...items];
  return useComposedGesture.apply(items1);
}
