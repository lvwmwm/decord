// Module ID: 7135
// Function ID: 7136
// Name: GestureDetector
// Dependencies: [21, 7136, 7138, 7139, 7142, 7177]
// Exports: GestureDetector

// Module 7135 (GestureDetector)
import Fragment from "Fragment" /* 21 */;
import _mod7136 from "module_7136" /* 7136 */;
import ComposedGesture from "ComposedGesture" /* 7138 */;
import Gesture from "Gesture" /* 7139 */;

const jsx = Fragment.jsx;

export function GestureDetector(gesture) {
  const obj = _mod7136;
  obj.useEnsureGestureHandlerRootView();
  if (!(gesture.gesture instanceof ComposedGesture.ComposedGesture)) {
    let tmp8;
    if (!(gesture.gesture instanceof Gesture.BaseGesture)) {
      const NativeDetector = tmp(7177).NativeDetector;
      const merged = Object.assign(gesture);
      tmp8 = <NativeDetector />;
    }
    return tmp8;
  }
  const GestureDetector = tmp(7142).GestureDetector;
  const merged1 = Object.assign(gesture);
  tmp8 = <GestureDetector />;
}
