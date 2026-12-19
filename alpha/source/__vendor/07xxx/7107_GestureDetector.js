// Module ID: 7107
// Function ID: 7108
// Name: GestureDetector
// Dependencies: [21, 7108, 7110, 7111, 7114, 7149]
// Exports: GestureDetector

// Module 7107 (GestureDetector)
import Fragment from "Fragment" /* 21 */;
import _mod7108 from "module_7108" /* 7108 */;
import ComposedGesture from "ComposedGesture" /* 7110 */;
import Gesture from "Gesture" /* 7111 */;

const jsx = Fragment.jsx;

export function GestureDetector(gesture) {
  const obj = _mod7108;
  obj.useEnsureGestureHandlerRootView();
  if (!(gesture.gesture instanceof ComposedGesture.ComposedGesture)) {
    let tmp8;
    if (!(gesture.gesture instanceof Gesture.BaseGesture)) {
      const NativeDetector = tmp(7149).NativeDetector;
      const merged = Object.assign(gesture);
      tmp8 = <NativeDetector />;
    }
    return tmp8;
  }
  const GestureDetector = tmp(7114).GestureDetector;
  const merged1 = Object.assign(gesture);
  tmp8 = <GestureDetector />;
}
