// Module ID: 7000
// Function ID: 7001
// Name: GestureDetector
// Dependencies: [21, 7001, 7003, 7004, 7007, 7042]
// Exports: GestureDetector

// Module 7000 (GestureDetector)
import Fragment from "Fragment" /* 21 */;
import _mod7001 from "module_7001" /* 7001 */;
import ComposedGesture from "ComposedGesture" /* 7003 */;
import Gesture from "Gesture" /* 7004 */;

const jsx = Fragment.jsx;

export function GestureDetector(gesture) {
  const obj = _mod7001;
  obj.useEnsureGestureHandlerRootView();
  if (!(gesture.gesture instanceof ComposedGesture.ComposedGesture)) {
    let tmp8;
    if (!(gesture.gesture instanceof Gesture.BaseGesture)) {
      const NativeDetector = tmp(7042).NativeDetector;
      const merged = Object.assign(gesture);
      tmp8 = <NativeDetector />;
    }
    return tmp8;
  }
  const GestureDetector = tmp(7007).GestureDetector;
  const merged1 = Object.assign(gesture);
  tmp8 = <GestureDetector />;
}
