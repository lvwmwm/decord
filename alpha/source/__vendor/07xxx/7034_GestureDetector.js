// Module ID: 7034
// Function ID: 7035
// Name: GestureDetector
// Dependencies: [21, 7035, 7037, 7038, 7041, 7076]
// Exports: GestureDetector

// Module 7034 (GestureDetector)
import Fragment from "Fragment" /* 21 */;
import _mod7035 from "module_7035" /* 7035 */;
import ComposedGesture from "ComposedGesture" /* 7037 */;
import Gesture from "Gesture" /* 7038 */;

const jsx = Fragment.jsx;

export function GestureDetector(gesture) {
  const obj = _mod7035;
  obj.useEnsureGestureHandlerRootView();
  if (!(gesture.gesture instanceof ComposedGesture.ComposedGesture)) {
    let tmp8;
    if (!(gesture.gesture instanceof Gesture.BaseGesture)) {
      const NativeDetector = tmp(7076).NativeDetector;
      const merged = Object.assign(gesture);
      tmp8 = <NativeDetector />;
    }
    return tmp8;
  }
  const GestureDetector = tmp(7041).GestureDetector;
  const merged1 = Object.assign(gesture);
  tmp8 = <GestureDetector />;
}
