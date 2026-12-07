// Module ID: 6983
// Function ID: 6984
// Name: GestureDetector
// Dependencies: [21, 6984, 6986, 6987, 6990, 7025]
// Exports: GestureDetector

// Module 6983 (GestureDetector)
import Fragment from "Fragment" /* 21 */;
import _mod6984 from "module_6984" /* 6984 */;
import ComposedGesture from "ComposedGesture" /* 6986 */;
import Gesture from "Gesture" /* 6987 */;

const jsx = Fragment.jsx;

export function GestureDetector(gesture) {
  const obj = _mod6984;
  obj.useEnsureGestureHandlerRootView();
  if (!(gesture.gesture instanceof ComposedGesture.ComposedGesture)) {
    let tmp8;
    if (!(gesture.gesture instanceof Gesture.BaseGesture)) {
      const NativeDetector = tmp(7025).NativeDetector;
      const merged = Object.assign(gesture);
      tmp8 = <NativeDetector />;
    }
    return tmp8;
  }
  const GestureDetector = tmp(6990).GestureDetector;
  const merged1 = Object.assign(gesture);
  tmp8 = <GestureDetector />;
}
