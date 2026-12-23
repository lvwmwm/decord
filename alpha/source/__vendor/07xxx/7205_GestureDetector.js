// Module ID: 7205
// Function ID: 7206
// Name: GestureDetector
// Dependencies: [21, 7206, 7208, 7209, 7212, 7247]
// Exports: GestureDetector

// Module 7205 (GestureDetector)
import Fragment from "Fragment" /* 21 */;
import _mod7206 from "module_7206" /* 7206 */;
import ComposedGesture from "ComposedGesture" /* 7208 */;
import Gesture from "Gesture" /* 7209 */;

const jsx = Fragment.jsx;

export function GestureDetector(gesture) {
  const obj = _mod7206;
  obj.useEnsureGestureHandlerRootView();
  if (!(gesture.gesture instanceof ComposedGesture.ComposedGesture)) {
    let tmp8;
    if (!(gesture.gesture instanceof Gesture.BaseGesture)) {
      const NativeDetector = tmp(7247).NativeDetector;
      const merged = Object.assign(gesture);
      tmp8 = <NativeDetector />;
    }
    return tmp8;
  }
  const GestureDetector = tmp(7212).GestureDetector;
  const merged1 = Object.assign(gesture);
  tmp8 = <GestureDetector />;
}
