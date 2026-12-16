// Module ID: 7110
// Function ID: 7111
// Name: GestureDetector
// Dependencies: [21, 7111, 7113, 7114, 7117, 7152]
// Exports: GestureDetector

// Module 7110 (GestureDetector)
import Fragment from "Fragment" /* 21 */;
import _mod7111 from "module_7111" /* 7111 */;
import ComposedGesture from "ComposedGesture" /* 7113 */;
import Gesture from "Gesture" /* 7114 */;

const jsx = Fragment.jsx;

export function GestureDetector(gesture) {
  const obj = _mod7111;
  obj.useEnsureGestureHandlerRootView();
  if (!(gesture.gesture instanceof ComposedGesture.ComposedGesture)) {
    let tmp8;
    if (!(gesture.gesture instanceof Gesture.BaseGesture)) {
      const NativeDetector = tmp(7152).NativeDetector;
      const merged = Object.assign(gesture);
      tmp8 = <NativeDetector />;
    }
    return tmp8;
  }
  const GestureDetector = tmp(7117).GestureDetector;
  const merged1 = Object.assign(gesture);
  tmp8 = <GestureDetector />;
}
