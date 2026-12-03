// Module ID: 6942
// Function ID: 6943
// Name: GestureDetector
// Dependencies: [21, 6943, 6945, 6946, 6949, 6984]
// Exports: GestureDetector

// Module 6942 (GestureDetector)
import Fragment from "Fragment" /* 21 */;
import _mod6943 from "module_6943" /* 6943 */;
import ComposedGesture from "ComposedGesture" /* 6945 */;
import Gesture from "Gesture" /* 6946 */;

const jsx = Fragment.jsx;

export function GestureDetector(gesture) {
  const obj = _mod6943;
  obj.useEnsureGestureHandlerRootView();
  if (!(gesture.gesture instanceof ComposedGesture.ComposedGesture)) {
    let tmp8;
    if (!(gesture.gesture instanceof Gesture.BaseGesture)) {
      const NativeDetector = tmp(6984).NativeDetector;
      const merged = Object.assign(gesture);
      tmp8 = <NativeDetector />;
    }
    return tmp8;
  }
  const GestureDetector = tmp(6949).GestureDetector;
  const merged1 = Object.assign(gesture);
  tmp8 = <GestureDetector />;
}
