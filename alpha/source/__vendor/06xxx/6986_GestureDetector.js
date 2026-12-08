// Module ID: 6986
// Function ID: 6987
// Name: GestureDetector
// Dependencies: [21, 6987, 6989, 6990, 6993, 7028]
// Exports: GestureDetector

// Module 6986 (GestureDetector)
import Fragment from "Fragment" /* 21 */;
import _mod6987 from "module_6987" /* 6987 */;
import ComposedGesture from "ComposedGesture" /* 6989 */;
import Gesture from "Gesture" /* 6990 */;

const jsx = Fragment.jsx;

export function GestureDetector(gesture) {
  const obj = _mod6987;
  obj.useEnsureGestureHandlerRootView();
  if (!(gesture.gesture instanceof ComposedGesture.ComposedGesture)) {
    let tmp8;
    if (!(gesture.gesture instanceof Gesture.BaseGesture)) {
      const NativeDetector = tmp(7028).NativeDetector;
      const merged = Object.assign(gesture);
      tmp8 = <NativeDetector />;
    }
    return tmp8;
  }
  const GestureDetector = tmp(6993).GestureDetector;
  const merged1 = Object.assign(gesture);
  tmp8 = <GestureDetector />;
}
