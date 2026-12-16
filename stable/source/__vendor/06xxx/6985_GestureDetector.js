// Module ID: 6985
// Function ID: 6986
// Name: GestureDetector
// Dependencies: [21, 6986, 6988, 6989, 6992, 7027]
// Exports: GestureDetector

// Module 6985 (GestureDetector)
import Fragment from "Fragment" /* 21 */;
import _mod6986 from "module_6986" /* 6986 */;
import ComposedGesture from "ComposedGesture" /* 6988 */;
import Gesture from "Gesture" /* 6989 */;

const jsx = Fragment.jsx;

export function GestureDetector(gesture) {
  const obj = _mod6986;
  obj.useEnsureGestureHandlerRootView();
  if (!(gesture.gesture instanceof ComposedGesture.ComposedGesture)) {
    let tmp8;
    if (!(gesture.gesture instanceof Gesture.BaseGesture)) {
      const NativeDetector = tmp(7027).NativeDetector;
      const merged = Object.assign(gesture);
      tmp8 = <NativeDetector />;
    }
    return tmp8;
  }
  const GestureDetector = tmp(6992).GestureDetector;
  const merged1 = Object.assign(gesture);
  tmp8 = <GestureDetector />;
}
