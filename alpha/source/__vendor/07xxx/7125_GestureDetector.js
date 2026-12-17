// Module ID: 7125
// Function ID: 7126
// Name: GestureDetector
// Dependencies: [21, 7126, 7128, 7129, 7132, 7167]
// Exports: GestureDetector

// Module 7125 (GestureDetector)
import Fragment from "Fragment" /* 21 */;
import _mod7126 from "module_7126" /* 7126 */;
import ComposedGesture from "ComposedGesture" /* 7128 */;
import Gesture from "Gesture" /* 7129 */;

const jsx = Fragment.jsx;

export function GestureDetector(gesture) {
  const obj = _mod7126;
  obj.useEnsureGestureHandlerRootView();
  if (!(gesture.gesture instanceof ComposedGesture.ComposedGesture)) {
    let tmp8;
    if (!(gesture.gesture instanceof Gesture.BaseGesture)) {
      const NativeDetector = tmp(7167).NativeDetector;
      const merged = Object.assign(gesture);
      tmp8 = <NativeDetector />;
    }
    return tmp8;
  }
  const GestureDetector = tmp(7132).GestureDetector;
  const merged1 = Object.assign(gesture);
  tmp8 = <GestureDetector />;
}
