// Module ID: 7007
// Function ID: 7008
// Name: GestureDetector
// Dependencies: [21, 7008, 7010, 7011, 7014, 7049]
// Exports: GestureDetector

// Module 7007 (GestureDetector)
import Fragment from "Fragment" /* 21 */;
import _mod7008 from "module_7008" /* 7008 */;
import ComposedGesture from "ComposedGesture" /* 7010 */;
import Gesture from "Gesture" /* 7011 */;

const jsx = Fragment.jsx;

export function GestureDetector(gesture) {
  const obj = _mod7008;
  obj.useEnsureGestureHandlerRootView();
  if (!(gesture.gesture instanceof ComposedGesture.ComposedGesture)) {
    let tmp8;
    if (!(gesture.gesture instanceof Gesture.BaseGesture)) {
      const NativeDetector = tmp(7049).NativeDetector;
      const merged = Object.assign(gesture);
      tmp8 = <NativeDetector />;
    }
    return tmp8;
  }
  const GestureDetector = tmp(7014).GestureDetector;
  const merged1 = Object.assign(gesture);
  tmp8 = <GestureDetector />;
}
