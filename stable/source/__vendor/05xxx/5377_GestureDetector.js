// Module ID: 5377
// Function ID: 5378
// Name: GestureDetector
// Dependencies: [21, 5378, 5380, 5381, 5384, 5419]
// Exports: GestureDetector

// Module 5377 (GestureDetector)
import Fragment from "Fragment" /* 21 */;
import _mod5378 from "module_5378" /* 5378 */;
import ComposedGesture from "ComposedGesture" /* 5380 */;
import Gesture from "Gesture" /* 5381 */;

const jsx = Fragment.jsx;

export function GestureDetector(gesture) {
  const obj = _mod5378;
  obj.useEnsureGestureHandlerRootView();
  if (!(gesture.gesture instanceof ComposedGesture.ComposedGesture)) {
    let tmp8;
    if (!(gesture.gesture instanceof Gesture.BaseGesture)) {
      const NativeDetector = tmp(5419).NativeDetector;
      const merged = Object.assign(gesture);
      tmp8 = <NativeDetector />;
    }
    return tmp8;
  }
  const GestureDetector = tmp(5384).GestureDetector;
  const merged1 = Object.assign(gesture);
  tmp8 = <GestureDetector />;
}
