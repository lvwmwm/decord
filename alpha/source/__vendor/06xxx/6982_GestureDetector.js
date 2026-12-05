// Module ID: 6982
// Function ID: 6983
// Name: GestureDetector
// Dependencies: [21, 6983, 6985, 6986, 6989, 7024]
// Exports: GestureDetector

// Module 6982 (GestureDetector)
import Fragment from "Fragment" /* 21 */;
import _mod6983 from "module_6983" /* 6983 */;
import ComposedGesture from "ComposedGesture" /* 6985 */;
import Gesture from "Gesture" /* 6986 */;

const jsx = Fragment.jsx;

export function GestureDetector(gesture) {
  const obj = _mod6983;
  obj.useEnsureGestureHandlerRootView();
  if (!(gesture.gesture instanceof ComposedGesture.ComposedGesture)) {
    let tmp8;
    if (!(gesture.gesture instanceof Gesture.BaseGesture)) {
      const NativeDetector = tmp(7024).NativeDetector;
      const merged = Object.assign(gesture);
      tmp8 = <NativeDetector />;
    }
    return tmp8;
  }
  const GestureDetector = tmp(6989).GestureDetector;
  const merged1 = Object.assign(gesture);
  tmp8 = <GestureDetector />;
}
