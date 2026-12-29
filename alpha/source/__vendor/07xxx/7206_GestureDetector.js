// Module ID: 7206
// Function ID: 7207
// Name: GestureDetector
// Dependencies: [21, 7207, 7209, 7210, 7213, 7248]
// Exports: GestureDetector

// Module 7206 (GestureDetector)
import Fragment from "Fragment" /* 21 */;
import _mod7207 from "module_7207" /* 7207 */;
import ComposedGesture from "ComposedGesture" /* 7209 */;
import Gesture from "Gesture" /* 7210 */;

const jsx = Fragment.jsx;

export function GestureDetector(gesture) {
  const obj = _mod7207;
  obj.useEnsureGestureHandlerRootView();
  if (!(gesture.gesture instanceof ComposedGesture.ComposedGesture)) {
    let tmp8;
    if (!(gesture.gesture instanceof Gesture.BaseGesture)) {
      const NativeDetector = tmp(7248).NativeDetector;
      const merged = Object.assign(gesture);
      tmp8 = <NativeDetector />;
    }
    return tmp8;
  }
  const GestureDetector = tmp(7213).GestureDetector;
  const merged1 = Object.assign(gesture);
  tmp8 = <GestureDetector />;
}
