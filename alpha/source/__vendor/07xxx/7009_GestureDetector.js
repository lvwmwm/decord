// Module ID: 7009
// Function ID: 7010
// Name: GestureDetector
// Dependencies: [21, 7010, 7012, 7013, 7016, 7051]
// Exports: GestureDetector

// Module 7009 (GestureDetector)
import Fragment from "Fragment" /* 21 */;
import _mod7010 from "module_7010" /* 7010 */;
import ComposedGesture from "ComposedGesture" /* 7012 */;
import Gesture from "Gesture" /* 7013 */;

const jsx = Fragment.jsx;

export function GestureDetector(gesture) {
  const obj = _mod7010;
  obj.useEnsureGestureHandlerRootView();
  if (!(gesture.gesture instanceof ComposedGesture.ComposedGesture)) {
    let tmp8;
    if (!(gesture.gesture instanceof Gesture.BaseGesture)) {
      const NativeDetector = tmp(7051).NativeDetector;
      const merged = Object.assign(gesture);
      tmp8 = <NativeDetector />;
    }
    return tmp8;
  }
  const GestureDetector = tmp(7016).GestureDetector;
  const merged1 = Object.assign(gesture);
  tmp8 = <GestureDetector />;
}
