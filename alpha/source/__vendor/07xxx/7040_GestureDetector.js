// Module ID: 7040
// Function ID: 7041
// Name: GestureDetector
// Dependencies: [21, 7041, 7043, 7044, 7047, 7082]
// Exports: GestureDetector

// Module 7040 (GestureDetector)
import Fragment from "Fragment" /* 21 */;
import _mod7041 from "module_7041" /* 7041 */;
import ComposedGesture from "ComposedGesture" /* 7043 */;
import Gesture from "Gesture" /* 7044 */;

const jsx = Fragment.jsx;

export function GestureDetector(gesture) {
  const obj = _mod7041;
  obj.useEnsureGestureHandlerRootView();
  if (!(gesture.gesture instanceof ComposedGesture.ComposedGesture)) {
    let tmp8;
    if (!(gesture.gesture instanceof Gesture.BaseGesture)) {
      const NativeDetector = tmp(7082).NativeDetector;
      const merged = Object.assign(gesture);
      tmp8 = <NativeDetector />;
    }
    return tmp8;
  }
  const GestureDetector = tmp(7047).GestureDetector;
  const merged1 = Object.assign(gesture);
  tmp8 = <GestureDetector />;
}
