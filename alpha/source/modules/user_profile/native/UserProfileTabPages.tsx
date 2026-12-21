// Module ID: 16296
// Function ID: 16297
// Name: UserProfileTabPages
// Dependencies: [32, 19, 17, 21, 1661, 1502, 1636, 5810, 1714, 13939, 2]
// Exports: useMeasuredTabItems

// Module 16296 (UserProfileTabPages)
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import useIsScreenReaderEnabled from "useIsScreenReaderEnabled" /* 5810 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, dependencyMap, set;

const ScrollView = react_native.ScrollView;
const jsx = Fragment.jsx;
let closure_7 = { code: "(function UserProfileTabPagesTsx1(){let[isDragging,activeIndex,pageHeights]=this.__closure;if(isDragging.get())return-1;const index=Math.round(activeIndex.get());return pageHeights.get()[index]==null?-1:index;})" };
let closure_8 = { code: "(function UserProfileTabPagesTsx2(index){let[destinationIndex,scrollPosition,fillHeight,pagerHeight,pageHeights,scheduleOnRN,scrollUpToFit]=this.__closure;if(index===-1||index===destinationIndex.get())return;const isInitialPage=destinationIndex.get()===-1;destinationIndex.set(index);if(isInitialPage||scrollPosition==null||fillHeight<=0)return;const heightDelta=pagerHeight.get()-Math.max(pageHeights.get()[index],fillHeight);if(heightDelta>0){scheduleOnRN(scrollUpToFit,heightDelta,scrollPosition.get());}})" };
let closure_9 = { code: "(function UserProfileTabPagesTsx3(){let[pageHeights,visiblePageRange,fillHeight,scrollPosition,releaseScrollY]=this.__closure;var _heights$lo,_heights$hi,_scrollPosition$get,_scrollPosition;const heights=pageHeights.get();const[lo,hi]=visiblePageRange.get();const contentHeight=Math.max((_heights$lo=heights[lo])!==null&&_heights$lo!==void 0?_heights$lo:0,(_heights$hi=heights[hi])!==null&&_heights$hi!==void 0?_heights$hi:0);return{pageIndex:lo===hi?lo:null,targetHeight:Math.max(contentHeight,fillHeight),scrollY:(_scrollPosition$get=(_scrollPosition=scrollPosition)===null||_scrollPosition===void 0?void 0:_scrollPosition.get())!==null&&_scrollPosition$get!==void 0?_scrollPosition$get:0,releaseY:releaseScrollY.get()};})" };
let closure_10 = { code: "(function UserProfileTabPagesTsx4({pageIndex:pageIndex,targetHeight:targetHeight,scrollY:scrollY,releaseY:releaseY},previous){let[pagerHeight,scrollPosition,fillHeight,scheduleOnRN,scrollUpToFit,releaseScrollY]=this.__closure;const currentHeight=pagerHeight.get();let nextHeight=targetHeight;if(targetHeight<currentHeight&&scrollPosition!=null&&fillHeight>0){const pageShrank=pageIndex!=null&&(previous===null||previous===void 0?void 0:previous.pageIndex)===pageIndex&&targetHeight<previous.targetHeight;if(pageShrank&&scrollY+fillHeight>targetHeight){scheduleOnRN(scrollUpToFit,currentHeight-targetHeight,scrollY);return;}if(releaseY>=0&&scrollY<=releaseY+1){releaseScrollY.set(-1);}else{nextHeight=Math.max(targetHeight,Math.min(currentHeight,scrollY+fillHeight));}}if(nextHeight!==currentHeight){pagerHeight.set(nextHeight);}})" };
let closure_11 = { code: "(function UserProfileTabPagesTsx5(){let[pagerHeight]=this.__closure;const height=pagerHeight.get();return height>0?{height:height}:{};})" };
let closure_12 = { code: "(function UserProfileTabPagesTsx6(){let[isDragging]=this.__closure;isDragging.set(true);})" };
let closure_13 = { code: "(function UserProfileTabPagesTsx7(){let[isDragging]=this.__closure;isDragging.set(false);})" };
const memoResult = react.memo(function UserProfileTabPages(arg0) {
  let activeIndex;
  let c3;
  let pageHeights;
  let scrollPosition;
  let scrollViewRef;
  let sharedValue1;
  let state;
  let tmp14;
  let tmp15;
  let tmp16;
  let tmp17;
  let tmp18;
  let tmp19;
  let tmp20;
  let tmp21;
  let tmp22;
  let tmp23;
  let tmp24;
  let tmp25;
  let tmp28;
  let tmp29;
  let tmp30;
  let tmp31;
  let tmp32;
  let tmp33;
  let tmp34;
  let tmp35;
  let tmp36;
  let tmp37;
  let tmp38;
  let tmp39;
  let tmp4;
  let tmp40;
  let tmp42;
  let tmp43;
  let tmp45;
  let tmp46;
  let tmp48;
  let tmp49;
  let useReducedMotion;
  let visiblePageRange;
  ({ state, pageHeights, scrollPosition, scrollViewRef } = arg0);
  c3 = undefined;
  let tmp2 = useReducedMotion;
  const height = sharedValue1(useReducedMotion[5])().height;
  const bottom = sharedValue1(useReducedMotion[6])().bottom;
  let obj = react;
  const tmp3 = _slicedToArray(react.useState(0), 2);
  [tmp4, c3] = tmp3;
  const ref = react.useRef(null);
  const items = [height, bottom, scrollPosition];
  const callback = react.useCallback(() => {
    const current = ref.current;
    if (current != null) {
      current.measureInWindow((arg0, arg1) => {
        let num;
        const obj = scrollPosition;
        if (scrollPosition != null) {
          num = obj.get();
        }
        if (num == null) {
          num = 0;
        }
        const diff = height - (arg1 + num) - bottom;
        let num2 = 0;
        const tmp2 = closure_1_3;
        if (diff > 0) {
          num2 = diff;
        }
        tmp2(num2);
      });
    }
  }, items);
  ({ activeIndex, visiblePageRange } = state);
  let obj2 = scrollViewRef(useReducedMotion[4]);
  const sharedValue = obj2.useSharedValue(0);
  const obj3 = scrollViewRef(useReducedMotion[4]);
  const tmp = sharedValue1;
  sharedValue1 = obj3.useSharedValue(-1);
  const obj4 = scrollViewRef(useReducedMotion[4]);
  const sharedValue2 = obj4.useSharedValue(false);
  const obj5 = scrollViewRef(useReducedMotion[4]);
  useReducedMotion = state.useReducedMotion;
  const items1 = [scrollViewRef, sharedValue1, useReducedMotion];
  const sharedValue3 = obj5.useSharedValue(-1);
  const callback1 = react.useCallback((arg0, arg1) => {
    scrollViewRef = arg0;
    let closure_1 = arg1;
    let current;
    if (scrollViewRef != null) {
      current = scrollViewRef.current;
    }
    let nativeScrollRef;
    if (current != null) {
      nativeScrollRef = current.getNativeScrollRef();
    }
    let innerViewRef;
    if (current != null) {
      innerViewRef = current.getInnerViewRef();
    }
    const tmp4 = null != current && null != nativeScrollRef && null != innerViewRef;
    if (tmp4) {
      nativeScrollRef.measure((arg0, arg1, arg2, arg3) => {
        closure_0 = arg3;
        innerViewRef.measure((arg0, arg1, arg2, arg3) => {
          let tmp5;
          const bound = Math.max(arg3 - closure_0 - closure_0, 0);
          const result = sharedValue1.set(bound);
          if (closure_1 > bound) {
            const obj = { y: bound, animated: tmp5 };
            tmp5 = !useReducedMotion;
            const scrollTo = current.scrollTo;
            if (!useReducedMotion) {
              const obj2 = useIsScreenReaderEnabled;
              tmp5 = !obj2.getIsScreenReaderEnabled();
            }
            scrollTo(obj);
          }
        });
      });
    }
  }, items1);
  const items2 = [closure_7, sharedValue2, activeIndex, pageHeights];
  let c0;
  let c1;
  let c2;
  [tmp14, tmp15, tmp16, tmp17] = items2;
  const tmp13 = scrollViewRef(useReducedMotion[4]);
  class UserProfileTabPagesTsx1 {
    constructor() {
      if (_undefined.get()) {
        return -1;
      } else {
        const _Math = Math;
        const rounded = Math.round(_undefined2.get());
        let num = -1;
        if (null != _undefined3.get()[rounded]) {
          num = rounded;
        }
        return num;
      }
    }
  }
  const items3 = [tmp15, tmp16, tmp17];
  UserProfileTabPagesTsx1.__closure = items3;
  UserProfileTabPagesTsx1.__workletHash = 12657345027755;
  UserProfileTabPagesTsx1.__initData = tmp14;
  const items4 = [closure_8, sharedValue3, scrollPosition, tmp4, sharedValue, pageHeights, , ];
  const useAnimatedReaction = tmp13.useAnimatedReaction;
  items4[6] = scrollViewRef(tmp2[8]).scheduleOnRN;
  items4[7] = callback1;
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  let c4;
  let c5;
  let c6;
  [tmp18, tmp19, tmp20, tmp21, tmp22, tmp23, tmp24, tmp25] = items4;
  class UserProfileTabPagesTsx2 {
    constructor(arg0) {
      if (-1 !== arg0) {
        if (arg0 !== _undefined.get()) {
          const value = obj2.get();
          const result = obj2.set(arg0);
          if (-1 !== value) {
            const obj = c1;
            if (null != c1) {
              if (c2 > 0) {
                const _Math = Math;
                const value2 = _undefined2.get();
                const diff = value2 - Math.max(_undefined3.get()[arg0], tmp2);
                if (diff > 0) {
                  _undefined4(c6, diff, obj.get());
                }
              }
            }
          }
        }
      }
    }
  }
  const items5 = [tmp19, tmp20, tmp21, tmp22, tmp23, tmp24, tmp25];
  UserProfileTabPagesTsx2.__closure = items5;
  UserProfileTabPagesTsx2.__workletHash = 17354990160146;
  UserProfileTabPagesTsx2.__initData = tmp18;
  const animatedReaction = useAnimatedReaction(UserProfileTabPagesTsx1, UserProfileTabPagesTsx2);
  const items6 = [closure_9, pageHeights, visiblePageRange, tmp4, scrollPosition, sharedValue1];
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  c4 = undefined;
  [tmp28, tmp29, tmp30, tmp31, tmp32, tmp33] = items6;
  const tmp7Result = scrollViewRef(tmp2[4]);
  class UserProfileTabPagesTsx3 {
    constructor() {
      let num3;
      let tmp3;
      let tmp4;
      const value = _undefined.get();
      [tmp3, tmp4] = _undefined2.get();
      let num = value[tmp3];
      const _Math = Math;
      _slicedToArray(_undefined2.get(), 2);
      if (num == null) {
        num = 0;
      }
      let num2 = value[tmp4];
      if (num2 == null) {
        num2 = 0;
      }
      let tmp6 = null;
      const maxResult = max(num, num2);
      if (tmp3 === tmp4) {
        tmp6 = tmp3;
      }
      const obj = { pageIndex: tmp6, targetHeight: Math.max(maxResult, c2), scrollY: num3, releaseY: _undefined3.get() };
      num3 = undefined;
      const obj2 = c3;
      if (c3 != null) {
        num3 = obj2.get();
      }
      if (num3 == null) {
        num3 = 0;
      }
      return obj;
    }
  }
  const items7 = [tmp29, tmp30, tmp31, tmp32, tmp33];
  UserProfileTabPagesTsx3.__closure = items7;
  UserProfileTabPagesTsx3.__workletHash = 15864881713307;
  UserProfileTabPagesTsx3.__initData = tmp28;
  const items8 = [closure_10, sharedValue, scrollPosition, tmp4, , , ];
  const useAnimatedReaction2 = tmp7Result.useAnimatedReaction;
  items8[4] = scrollViewRef(tmp2[8]).scheduleOnRN;
  items8[5] = callback1;
  items8[6] = sharedValue1;
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  c4 = undefined;
  c5 = undefined;
  [tmp34, tmp35, tmp36, tmp37, tmp38, tmp39, tmp40] = items8;
  class UserProfileTabPagesTsx4 {
    constructor(arg0, pageIndex) {
      let releaseY;
      let scrollY;
      let targetHeight;
      ({ pageIndex, targetHeight, scrollY, releaseY } = arg0);
      const value = _undefined.get();
      let bound = targetHeight;
      const obj = _undefined;
      if (targetHeight < value) {
        bound = targetHeight;
        if (null != c1) {
          bound = targetHeight;
          if (c2 > 0) {
            if (null != pageIndex) {
              let pageIndex1;
              if (pageIndex != null) {
                pageIndex1 = pageIndex.pageIndex;
              }
              if (pageIndex1 === pageIndex) {
                if (targetHeight < pageIndex.targetHeight) {
                  if (scrollY + c2 > targetHeight) {
                    _undefined2(c4, value - targetHeight, scrollY);
                  }
                }
              }
            }
            if (releaseY >= 0) {
              if (scrollY <= releaseY + 1) {
                const result = _undefined3.set(-1);
                bound = targetHeight;
              }
            }
            const _Math = Math;
            const _Math2 = Math;
            bound = Math.max(targetHeight, Math.min(value, scrollY + tmp14));
          }
        }
      }
      if (bound !== value) {
        const result1 = obj.set(bound);
      }
    }
  }
  const items9 = [tmp35, tmp36, tmp37, tmp38, tmp39, tmp40];
  UserProfileTabPagesTsx4.__closure = items9;
  UserProfileTabPagesTsx4.__workletHash = 16427141116659;
  UserProfileTabPagesTsx4.__initData = tmp34;
  const animatedReaction2 = useAnimatedReaction2(UserProfileTabPagesTsx3, UserProfileTabPagesTsx4);
  const items10 = [closure_11, sharedValue];
  c0 = undefined;
  [tmp42, tmp43] = items10;
  const tmp7Result2 = scrollViewRef(tmp2[4]);
  class UserProfileTabPagesTsx5 {
    constructor() {
      let obj;
      const value = _undefined.get();
      if (value > 0) {
        obj = { height: value };
        const obj2 = { height: value };
      } else {
        obj = {};
      }
      return obj;
    }
  }
  const items11 = [tmp43];
  UserProfileTabPagesTsx5.__closure = items11;
  UserProfileTabPagesTsx5.__workletHash = 14364504137498;
  UserProfileTabPagesTsx5.__initData = tmp42;
  const items12 = [closure_12, sharedValue2];
  c0 = undefined;
  [tmp45, tmp46] = items12;
  class UserProfileTabPagesTsx6 {
    constructor() {
      const result = _undefined.set(true);
    }
  }
  const items13 = [tmp46];
  UserProfileTabPagesTsx6.__closure = items13;
  UserProfileTabPagesTsx6.__workletHash = 5669274193379;
  UserProfileTabPagesTsx6.__initData = tmp45;
  const items14 = [sharedValue2];
  const animatedStyle = tmp7Result2.useAnimatedStyle(UserProfileTabPagesTsx5);
  const items15 = [closure_13, sharedValue2];
  c0 = undefined;
  [tmp48, tmp49] = items15;
  class UserProfileTabPagesTsx7 {
    constructor() {
      const result = _undefined.set(false);
    }
  }
  const items16 = [tmp49];
  UserProfileTabPagesTsx7.__closure = items16;
  UserProfileTabPagesTsx7.__workletHash = 9823673150153;
  UserProfileTabPagesTsx7.__initData = tmp48;
  const items17 = [sharedValue2];
  const callback2 = obj.useCallback(UserProfileTabPagesTsx6, items14);
  const callback3 = obj.useCallback(UserProfileTabPagesTsx7, items17);
  const View = tmp(tmp2[4]).View;
  return <View ref={ref} onLayout={callback} style={animatedStyle}>{null}</View>;
});
let result = size.fileFinishedImporting("modules/user_profile/native/UserProfileTabPages.tsx");

export default memoResult;
export function useMeasuredTabItems(items) {
  let items1;
  let ref;
  _require = items;
  let obj = require("module_1661");
  const sharedValue = obj.useSharedValue([]);
  dependencyMap = react.useRef([]);
  items = [sharedValue];
  const callback = react.useCallback((arg0, arg1) => {
    const tmp2 = arg1 <= 0 || ref.current[arg0] === arg1;
    if (!tmp2) {
      ref.current[arg0] = arg1;
      items = [];
      set = sharedValue.set;
      HermesBuiltin.arraySpread(items, ref.current, 0);
      const result = set(items);
    }
  }, items);
  const obj2 = {
    items: react.useMemo(() => items.map((children, index) => {
      let closure_0 = index;
      const obj = { page: closure_1_6(closure_1_5, obj2, children.id) };
      const merged = Object.assign(children);
      return obj;
    }), items1),
    pageHeights: sharedValue
  };
  items1 = [items, callback];
  return obj2;
}
