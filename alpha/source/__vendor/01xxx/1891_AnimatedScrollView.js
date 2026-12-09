// Module ID: 1891
// Function ID: 1892
// Name: AnimatedScrollView
// Dependencies: [19, 17, 21, 1828, 1892]
// Exports: AnimatedScrollView

// Module 1891 (AnimatedScrollView)
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import _mod1892 from "module_1892" /* 1892 */;
import react from "react" /* 19 */;
import NativeEventsManager from "NativeEventsManager" /* 1828 */;

const ScrollView = react_native.ScrollView;
const jsx = Fragment.jsx;
let closure_3 = NativeEventsManager.createAnimatedComponent(ScrollView);

export function AnimatedScrollView(arg0) {
  let ref;
  let scrollViewOffset;
  ({ scrollViewOffset, ref } = arg0);
  const merged = Object.assign(arg0, Object.assign({ scrollViewOffset: 0, ref: 0 }));
  if (null === ref) {
    const obj = _mod1892;
    ref = obj.useAnimatedRef();
  }
  if (scrollViewOffset) {
    const obj2 = _mod1892;
    const scrollOffset = obj2.useScrollOffset(ref, scrollViewOffset);
  }
  if (!("scrollEventThrottle" in merged)) {
    merged.scrollEventThrottle = 1;
  }
  const merged1 = Object.assign(merged);
  return <closure_3 ref={ref} />;
}
