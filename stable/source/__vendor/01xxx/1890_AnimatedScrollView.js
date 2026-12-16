// Module ID: 1890
// Function ID: 1891
// Name: AnimatedScrollView
// Dependencies: [19, 17, 21, 1827, 1891]
// Exports: AnimatedScrollView

// Module 1890 (AnimatedScrollView)
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import _mod1891 from "module_1891" /* 1891 */;
import react from "react" /* 19 */;
import NativeEventsManager from "NativeEventsManager" /* 1827 */;

const ScrollView = react_native.ScrollView;
const jsx = Fragment.jsx;
let closure_3 = NativeEventsManager.createAnimatedComponent(ScrollView);

export function AnimatedScrollView(arg0) {
  let ref;
  let scrollViewOffset;
  ({ scrollViewOffset, ref } = arg0);
  const merged = Object.assign(arg0, Object.assign({ scrollViewOffset: 0, ref: 0 }));
  if (null === ref) {
    const obj = _mod1891;
    ref = obj.useAnimatedRef();
  }
  if (scrollViewOffset) {
    const obj2 = _mod1891;
    const scrollOffset = obj2.useScrollOffset(ref, scrollViewOffset);
  }
  if (!("scrollEventThrottle" in merged)) {
    merged.scrollEventThrottle = 1;
  }
  const merged1 = Object.assign(merged);
  return <closure_3 ref={ref} />;
}
