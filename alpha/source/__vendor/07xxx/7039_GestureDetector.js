// Module ID: 7039
// Function ID: 7040
// Name: GestureDetector
// Dependencies: [21, 7040, 7042, 7043, 7046, 7081]
// Exports: GestureDetector

// Module 7039 (GestureDetector)
import Fragment from "Fragment" /* 21 */;
import _mod7040 from "module_7040" /* 7040 */;
import ComposedGesture from "ComposedGesture" /* 7042 */;
import Gesture from "Gesture" /* 7043 */;

const jsx = Fragment.jsx;

export function GestureDetector(gesture) {
  const obj = _mod7040;
  obj.useEnsureGestureHandlerRootView();
  if (!(gesture.gesture instanceof ComposedGesture.ComposedGesture)) {
    let tmp8;
    if (!(gesture.gesture instanceof Gesture.BaseGesture)) {
      const NativeDetector = tmp(7081).NativeDetector;
      const merged = Object.assign(gesture);
      tmp8 = <NativeDetector />;
    }
    return tmp8;
  }
  const GestureDetector = tmp(7046).GestureDetector;
  const merged1 = Object.assign(gesture);
  tmp8 = <GestureDetector />;
}
