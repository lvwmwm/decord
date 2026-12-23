// Module ID: 7826
// Function ID: 7827
// Name: Sheet/BottomSheetScrollView
// Dependencies: [32, 19, 21, 7159, 7827, 1662, 1715, 7818, 2]
// Exports: BottomSheetScrollView

// Module 7826 (Sheet/BottomSheetScrollView)
import Fragment from "Fragment" /* 21 */;
import _mod1662 from "module_1662" /* 1662 */;
import BottomSheetModal from "BottomSheetModal" /* 7159 */;
import BottomSheetScrollRestoration from "BottomSheetScrollRestoration" /* 7827 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

let tmp2;
const _mod1715 = tmp2(1715);
const BottomSheetSnapPoints = tmp2(7818);
function PositionRestoringScrollView(ref) {
  let tmp12;
  let tmp13;
  let tmp14;
  let tmp15;
  let tmp16;
  let tmp19;
  let tmp20;
  let tmp21;
  let tmp22;
  let tmp23;
  let tmp24;
  ref = ref.ref;
  const onScroll = ref.onScroll;
  const onScrollBeginDrag = ref.onScrollBeginDrag;
  const onContentSizeChange = ref.onContentSizeChange;
  const onLayout = ref.onLayout;
  const merged = Object.assign(ref, Object.assign({ ref: 0, onScroll: 0, onScrollBeginDrag: 0, onContentSizeChange: 0, onLayout: 0 }));
  const tmp2 = require;
  const tmp3 = dependencyMap;
  let obj = BottomSheetModal;
  const animatedIndex = obj.useBottomSheetInternal().animatedIndex;
  const first = _slicedToArray(react.useState(BottomSheetScrollRestoration.createBottomSheetScrollRestoration), 1)[0];
  closure_6 = react.useRef(null);
  const items = [ref];
  const callback = react.useCallback((current) => {
    closure_6.current = current;
    const tmp = closure_0;
    if (typeof closure_0 === "function") {
      closure_0 = tmp(current);
      return () => {
        closure_6.current = null;
        if (typeof closure_0 === "function") {
          tmp();
        } else {
          ref(null);
        }
      };
    } else {
      if (null != tmp) {
        tmp.current = current;
      }
      return () => {
        closure_1_6.current = null;
        if (null != closure_0) {
          closure_0.current = null;
        }
      };
    }
  }, items);
  closure_7 = react.useRef(null);
  const callback1 = react.useCallback(() => {
    if (null != ref.current) {
      const _cancelAnimationFrame = cancelAnimationFrame;
      cancelAnimationFrame(ref.current);
      ref.current = null;
    }
  }, []);
  const items1 = [callback1];
  const effect = react.useEffect(() => callback1, items1);
  const items2 = [callback1];
  const callback2 = react.useCallback((y) => {
    let closure_0;
    if (null != y) {
      callback1();
      const _requestAnimationFrame = requestAnimationFrame;
      closure_7.current = requestAnimationFrame(() => {
        closure_7.current = null;
        const current = ref.current;
        if (current != null) {
          const obj = { y, animated: false };
          current.scrollTo(obj);
        }
      });
    }
  }, items2);
  const items3 = [callback1, first];
  const items4 = [first, callback2];
  const callback3 = react.useCallback(() => {
    callback1();
    first.handleSheetRise();
  }, items3);
  const callback4 = react.useCallback((arg0) => callback2(first.handleSheetAtStartHeightChange(arg0)), items4);
  const items5 = [closure_6, animatedIndex];
  let c0;
  [tmp12, tmp13] = items5;
  const tmp11 = _mod1662;
  class BottomSheetScrollViewNativeTsx1 {
    constructor() {
      return _undefined.get() > 0;
    }
  }
  const items6 = [tmp13];
  BottomSheetScrollViewNativeTsx1.__closure = items6;
  BottomSheetScrollViewNativeTsx1.__workletHash = 681677080814;
  BottomSheetScrollViewNativeTsx1.__initData = tmp12;
  const items7 = [closure_7, , ];
  const useAnimatedReaction = tmp11.useAnimatedReaction;
  items7[1] = _mod1715.scheduleOnRN;
  items7[2] = callback3;
  c0 = undefined;
  let c1;
  [tmp14, tmp15, tmp16] = items7;
  class BottomSheetScrollViewNativeTsx2 {
    constructor(arg0, arg1) {
      const tmp = arg0 && false === arg1;
      if (tmp) {
        _undefined(c1);
      }
    }
  }
  const items8 = [tmp15, tmp16];
  BottomSheetScrollViewNativeTsx2.__closure = items8;
  BottomSheetScrollViewNativeTsx2.__workletHash = 15304891075577;
  BottomSheetScrollViewNativeTsx2.__initData = tmp14;
  const animatedReaction = useAnimatedReaction(BottomSheetScrollViewNativeTsx1, BottomSheetScrollViewNativeTsx2);
  const items9 = [closure_8, animatedIndex, ];
  const useAnimatedReaction2 = _mod1662.useAnimatedReaction;
  const tmp2Result = _mod1662;
  items9[2] = BottomSheetSnapPoints.START_SNAP_POINT_INDEX_THRESHOLD;
  c0 = undefined;
  c1 = undefined;
  [tmp19, tmp20, tmp21] = items9;
  class BottomSheetScrollViewNativeTsx3 {
    constructor() {
      return _undefined.get() < c1;
    }
  }
  const items10 = [tmp20, tmp21];
  BottomSheetScrollViewNativeTsx3.__closure = items10;
  BottomSheetScrollViewNativeTsx3.__workletHash = 3321394190514;
  BottomSheetScrollViewNativeTsx3.__initData = tmp19;
  const items11 = [closure_9, _mod1715.scheduleOnRN, callback4];
  c0 = undefined;
  c1 = undefined;
  [tmp22, tmp23, tmp24] = items11;
  class BottomSheetScrollViewNativeTsx4 {
    constructor(arg0, arg1) {
      if (arg0 !== arg1) {
        _undefined(c1, arg0);
      }
    }
  }
  const items12 = [tmp23, tmp24];
  BottomSheetScrollViewNativeTsx4.__closure = items12;
  BottomSheetScrollViewNativeTsx4.__workletHash = 3052370159490;
  BottomSheetScrollViewNativeTsx4.__initData = tmp22;
  const animatedReaction2 = useAnimatedReaction2(BottomSheetScrollViewNativeTsx3, BottomSheetScrollViewNativeTsx4);
  const items13 = [onScroll, first];
  const items14 = [callback1, onScrollBeginDrag, first];
  const callback5 = obj2.useCallback((nativeEvent) => {
    first.handleScroll(nativeEvent.nativeEvent.contentOffset.y);
    if (onScroll != null) {
      tmp2(nativeEvent);
    }
  }, items13);
  const items15 = [onContentSizeChange, first];
  const callback6 = obj2.useCallback((arg0) => {
    callback1();
    const result = first.handleUserScrollStart();
    if (onScrollBeginDrag != null) {
      tmp3(arg0);
    }
  }, items14);
  const items16 = [onLayout, first, callback2];
  const callback7 = obj2.useCallback((arg0, arg1) => {
    const result = first.handleContentHeightChange(arg1);
    if (onContentSizeChange != null) {
      tmp2(arg0, arg1);
    }
  }, items15);
  const callback8 = obj2.useCallback((nativeEvent) => {
    callback2(first.handleViewportHeightChange(nativeEvent.nativeEvent.layout.height));
    if (onLayout != null) {
      onLayout(nativeEvent);
    }
  }, items16);
  const BottomSheetScrollView = BottomSheetModal.BottomSheetScrollView;
  const merged1 = Object.assign(merged);
  return <BottomSheetScrollView ref={callback} onScroll={callback5} onScrollBeginDrag={callback6} onContentSizeChange={callback7} onLayout={callback8} />;
}
const jsx = Fragment.jsx;
const context = react.createContext(false);
let closure_6 = { code: "(function BottomSheetScrollViewNativeTsx1(){let[animatedIndex]=this.__closure;return animatedIndex.get()>0;})" };
let closure_7 = { code: "(function BottomSheetScrollViewNativeTsx2(isRaised,wasRaised){let[scheduleOnRN,handleSheetRise]=this.__closure;if(isRaised&&wasRaised===false){scheduleOnRN(handleSheetRise);}})" };
let closure_8 = { code: "(function BottomSheetScrollViewNativeTsx3(){let[animatedIndex,START_SNAP_POINT_INDEX_THRESHOLD]=this.__closure;return animatedIndex.get()<START_SNAP_POINT_INDEX_THRESHOLD;})" };
let closure_9 = { code: "(function BottomSheetScrollViewNativeTsx4(isAtStartHeight,wasAtStartHeight){let[scheduleOnRN,handleSheetAtStartHeightChange]=this.__closure;if(isAtStartHeight!==wasAtStartHeight){scheduleOnRN(handleSheetAtStartHeightChange,isAtStartHeight);}})" };
let result = size.fileFinishedImporting("design/components/Sheet/native/BottomSheetScrollView.native.tsx");

export const BottomSheetScrollRestorationContext = context;
export function BottomSheetScrollView(arg0) {
  let BottomSheetScrollView;
  const tmp = jsx;
  if (react.useContext(context)) {
    BottomSheetScrollView = PositionRestoringScrollView;
  } else {
    BottomSheetScrollView = BottomSheetModal.BottomSheetScrollView;
  }
  const obj = {};
  const merged = Object.assign(arg0);
  return tmp(BottomSheetScrollView, obj);
}
