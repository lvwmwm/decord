// Module ID: 15422
// Function ID: 15423
// Name: useReorderAutoScroll
// Dependencies: [19, 1662, 13537, 1715, 2]
// Exports: default, getAutoScrollSpeed

// Module 15422 (useReorderAutoScroll)
import _mod1662 from "module_1662" /* 1662 */;
import roundToNearestPixelDefault from "roundToNearestPixel" /* 13537 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

let tmp;
let tmp2;
let tmp3;
let tmp4;
const _mod1715 = tmp(1715);
let items = [{ code: "(function getAutoScrollSpeed_useReorderAutoScrollTsx1(absoluteY,viewport){let[AUTO_SCROLL_EDGE_SIZE,clamp]=this.__closure;if(viewport==null){return 0;}const fromTop=absoluteY-viewport.pageY;const fromBottom=viewport.pageY+viewport.height-absoluteY;if(fromTop<AUTO_SCROLL_EDGE_SIZE){return-1+clamp(fromTop,0,AUTO_SCROLL_EDGE_SIZE)/AUTO_SCROLL_EDGE_SIZE;}if(fromBottom<AUTO_SCROLL_EDGE_SIZE){return 1-clamp(fromBottom,0,AUTO_SCROLL_EDGE_SIZE)/AUTO_SCROLL_EDGE_SIZE;}return 0;})" }, 80, _mod1662.clamp];
let c0;
let c1;
[tmp2, tmp3, tmp4] = items;
function getAutoScrollSpeed(arg0, pageY) {
  if (null == pageY) {
    return 0;
  } else {
    let num2;
    const diff = arg0 - pageY.pageY;
    const diff1 = pageY.pageY + pageY.height - arg0;
    if (diff < c0) {
      num2 = _undefined(diff, 0, tmp4) / tmp4 - 1;
    } else {
      num2 = 0;
      if (diff1 < c0) {
        num2 = 1 - _undefined(diff1, 0, tmp4) / tmp4;
      }
    }
    return num2;
  }
}
let items1 = [tmp3, tmp4];
getAutoScrollSpeed.__closure = items1;
getAutoScrollSpeed.__workletHash = 13290876354185;
getAutoScrollSpeed.__initData = tmp2;
let closure_4 = { code: "(function useReorderAutoScrollTsx2({timeSincePreviousFrame:timeSincePreviousFrame}){let[autoScrollSpeed,autoScrollElapsed,MS_PER_FRAME_60FPS,AUTO_SCROLL_PIXELS_PER_SECOND,scrollTo,scrollRef,roundToNearestPixel,scrollOffset]=this.__closure;const speed=autoScrollSpeed.get();if(speed===0||timeSincePreviousFrame==null||timeSincePreviousFrame<=0){return;}autoScrollElapsed.set(autoScrollElapsed.get()+timeSincePreviousFrame);const elapsed=autoScrollElapsed.get();if(elapsed<MS_PER_FRAME_60FPS){return;}autoScrollElapsed.set(0);const delta=speed*AUTO_SCROLL_PIXELS_PER_SECOND*elapsed/1000;scrollTo(scrollRef,0,Math.max(roundToNearestPixel(scrollOffset.get()+delta),0),false);})" };
let closure_5 = { code: "(function useReorderAutoScrollTsx3(){let[autoScrollSpeed]=this.__closure;return autoScrollSpeed.get()!==0;})" };
let closure_6 = { code: "(function useReorderAutoScrollTsx4(isScrolling,wasScrolling){let[autoScrollElapsed,scheduleOnRN,setAutoScrollerActive]=this.__closure;if(wasScrolling==null||isScrolling===wasScrolling){return;}autoScrollElapsed.set(0);scheduleOnRN(setAutoScrollerActive,isScrolling);})" };
let result = size.fileFinishedImporting("modules/user_profile/native/useReorderAutoScroll.tsx");

export default function useReorderAutoScroll(ref) {
  let tmp10;
  let tmp11;
  let tmp12;
  let tmp13;
  let tmp14;
  let tmp15;
  let tmp19;
  let tmp20;
  let tmp21;
  let tmp22;
  let tmp23;
  let tmp24;
  let tmp7;
  let tmp8;
  let tmp9;
  let tmp = require;
  let obj = _mod1662;
  const scrollOffset = obj.useScrollOffset(ref);
  const obj2 = _mod1662;
  const autoScrollSpeed = obj2.useSharedValue(0);
  const obj3 = _mod1662;
  const sharedValue1 = obj3.useSharedValue(0);
  const items = [closure_4, autoScrollSpeed, sharedValue1, 16.666666666666668, 700, , , , ];
  const useFrameCallback = _mod1662.useFrameCallback;
  items[5] = _mod1662.scrollTo;
  items[6] = ref;
  items[7] = roundToNearestPixelDefault;
  items[8] = scrollOffset;
  let c3;
  let c4;
  let c5;
  let c6;
  let c7;
  [tmp7, tmp8, tmp9, tmp10, tmp11, tmp12, tmp13, tmp14, tmp15] = items;
  function useReorderAutoScrollTsx2(timeSincePreviousFrame) {
    timeSincePreviousFrame = timeSincePreviousFrame.timeSincePreviousFrame;
    const value = _undefined.get();
    if (0 !== value) {
      if (null != timeSincePreviousFrame) {
        if (timeSincePreviousFrame > 0) {
          const result = _undefined2.set(_undefined2.get() + timeSincePreviousFrame);
          const value2 = _undefined2.get();
          const obj = _undefined2;
          if (value2 >= c2) {
            const result1 = obj.set(0);
            const _Math = Math;
            _undefined3(c5, 0, Math.max(_undefined4(_undefined5.get() + value * c3 * value2 / 1000), 0), false);
          }
        }
      }
    }
  }
  const items1 = [tmp8, tmp9, tmp10, tmp11, tmp12, tmp13, tmp14, tmp15];
  useReorderAutoScrollTsx2.__closure = items1;
  useReorderAutoScrollTsx2.__workletHash = 1669274751943;
  useReorderAutoScrollTsx2.__initData = tmp7;
  const frameCallback = useFrameCallback(useReorderAutoScrollTsx2, false);
  const items2 = [frameCallback];
  const callback = react.useCallback((arg0) => {
    frameCallback.setActive(arg0);
  }, items2);
  const items3 = [closure_5, autoScrollSpeed];
  [tmp19, tmp20] = items3;
  function useReorderAutoScrollTsx3() {
    return 0 !== _undefined.get();
  }
  const items4 = [tmp20];
  useReorderAutoScrollTsx3.__closure = items4;
  useReorderAutoScrollTsx3.__workletHash = 11289985824458;
  useReorderAutoScrollTsx3.__initData = tmp19;
  const items5 = [closure_6, sharedValue1, , ];
  const useAnimatedReaction = _mod1662.useAnimatedReaction;
  _mod1662;
  items5[2] = _mod1715.scheduleOnRN;
  items5[3] = callback;
  let c0;
  let c1;
  let c2;
  [tmp21, tmp22, tmp23, tmp24] = items5;
  function useReorderAutoScrollTsx4(arg0, arg1) {
    const tmp = null != arg1 && arg0 !== arg1;
    if (tmp) {
      const result = _undefined.set(0);
      _undefined2(c2, arg0);
    }
  }
  const items6 = [tmp22, tmp23, tmp24];
  useReorderAutoScrollTsx4.__closure = items6;
  useReorderAutoScrollTsx4.__workletHash = 10800247473224;
  useReorderAutoScrollTsx4.__initData = tmp21;
  const animatedReaction = useAnimatedReaction(useReorderAutoScrollTsx3, useReorderAutoScrollTsx4);
  return { scrollOffset, autoScrollSpeed };
};
export { getAutoScrollSpeed };
