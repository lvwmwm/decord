// Module ID: 7203
// Function ID: 7204
// Name: GestureDetector
// Dependencies: [21, 7204, 7206, 7207, 7210, 7245]
// Exports: GestureDetector

// Module 7203 (GestureDetector)
import Fragment from "Fragment" /* 21 */;
import _mod7204 from "module_7204" /* 7204 */;
import ComposedGesture from "ComposedGesture" /* 7206 */;
import Gesture from "Gesture" /* 7207 */;

const jsx = Fragment.jsx;

export function GestureDetector(gesture) {
  const obj = _mod7204;
  obj.useEnsureGestureHandlerRootView();
  if (!(gesture.gesture instanceof ComposedGesture.ComposedGesture)) {
    let tmp8;
    if (!(gesture.gesture instanceof Gesture.BaseGesture)) {
      const NativeDetector = tmp(7245).NativeDetector;
      const merged = Object.assign(gesture);
      tmp8 = <NativeDetector />;
    }
    return tmp8;
  }
  const GestureDetector = tmp(7210).GestureDetector;
  const merged1 = Object.assign(gesture);
  tmp8 = <GestureDetector />;
}
