// Module ID: 15214
// Function ID: 15215
// Name: ZoomLayoutPager
// Dependencies: [32, 19, 17, 21, 5942, 1662, 1715, 5936, 7189, 2]

// Module 15214 (ZoomLayoutPager)
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import _modDef1662 from "module_1662" /* 1662 */;
import springPresets from "springPresets" /* 5942 */;
import LegacyBaseButton from "LegacyBaseButton" /* 7189 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

let _Math2, _undefined, _undefined2, _undefined3, diff, failResult, num5, rounded, rounded1, set, sum, tmp10Result, tmp2Result, tmp9Result, value;

let View = react_native.View;
const jsx = Fragment.jsx;
let obj = { stiffness: 100, overshootClamping: true };
let merged = Object.assign(springPresets.springStandard);
let closure_8 = { code: "(function ZoomLayoutPagerNativeTsx1(){let[cancelAnimation,pagePosition,dragging,onEndDrag,onMomentumEnd,isPaging]=this.__closure;var _onMomentumEnd;cancelAnimation(pagePosition);if(dragging.get()){var _onEndDrag;dragging.set(false);(_onEndDrag=onEndDrag)===null||_onEndDrag===void 0||_onEndDrag();}(_onMomentumEnd=onMomentumEnd)===null||_onMomentumEnd===void 0||_onMomentumEnd();isPaging.set(false);})" };
let closure_9 = { code: "(function ZoomLayoutPagerNativeTsx2(finished){let[onScroll,page,width,isPaging,onMomentumEnd]=this.__closure;var _onScroll,_onMomentumEnd;if(!finished)return;(_onScroll=onScroll)===null||_onScroll===void 0||_onScroll(page*width);isPaging.set(false);(_onMomentumEnd=onMomentumEnd)===null||_onMomentumEnd===void 0||_onMomentumEnd();})" };
let closure_10 = { code: "(function ZoomLayoutPagerNativeTsx3(index,animated=true,velocity=0){let[stopPaging,firstPage,lastPage,currentPageShared,scheduleOnRN,updateCurrentPage,isPaging,onMomentumBegin,pagePosition,withSpring,SPRING_CONFIG,width,_worklet_7743549908746_init_data,onScroll,onMomentumEnd]=this.__closure;stopPaging();const page=Math.max(firstPage,Math.min(lastPage,index));currentPageShared.set(page);scheduleOnRN(updateCurrentPage,page);if(animated){var _onMomentumBegin;isPaging.set(true);(_onMomentumBegin=onMomentumBegin)===null||_onMomentumBegin===void 0||_onMomentumBegin();pagePosition.set(withSpring(page,{...SPRING_CONFIG,velocity:-velocity/width},'respect-motion-settings',function ZoomLayoutPagerNativeTsx2Factory([_worklet_7743549908746_init_data,onScroll,page,width,isPaging,onMomentumEnd]){const ZoomLayoutPagerNativeTsx2=function(finished){if(!finished)return;onScroll===null||onScroll===void 0||onScroll(page*width);isPaging.set(false);onMomentumEnd===null||onMomentumEnd===void 0||onMomentumEnd();};ZoomLayoutPagerNativeTsx2.__closure=[onScroll,page,width,isPaging,onMomentumEnd];ZoomLayoutPagerNativeTsx2.__workletHash=7743549908746;ZoomLayoutPagerNativeTsx2.__initData=_worklet_7743549908746_init_data;return ZoomLayoutPagerNativeTsx2;}([_worklet_7743549908746_init_data,onScroll,page,width,isPaging,onMomentumEnd])));}else{var _onScroll;pagePosition.set(page);(_onScroll=onScroll)===null||_onScroll===void 0||_onScroll(page*width);}})" };
let closure_11 = { code: "(function ZoomLayoutPagerNativeTsx4(_,manager){let[gestureEnabled]=this.__closure;if(!gestureEnabled.get())manager.fail();})" };
let closure_12 = { code: "(function ZoomLayoutPagerNativeTsx5(){let[stopPaging,dragStartPosition,pagePosition,dragging,isPaging,onBeginDrag]=this.__closure;var _onBeginDrag;stopPaging();dragStartPosition.set(pagePosition.get());dragging.set(true);isPaging.set(true);(_onBeginDrag=onBeginDrag)===null||_onBeginDrag===void 0||_onBeginDrag();})" };
let closure_13 = { code: "(function ZoomLayoutPagerNativeTsx6(event){let[dragStartPosition,width,firstPage,lastPage,pagePosition]=this.__closure;let position=dragStartPosition.get()-event.translationX/width;if(position<firstPage)position=firstPage+(position-firstPage)*0.3;else if(position>lastPage)position=lastPage+(position-lastPage)*0.3;pagePosition.set(position);})" };
let closure_14 = { code: "(function ZoomLayoutPagerNativeTsx7(event,success){let[pagePosition,dragStartPosition,pageChangeVelocityThreshold,pageChangePositionThreshold,goToPage]=this.__closure;const distance=pagePosition.get()-dragStartPosition.get();const startPage=Math.round(dragStartPosition.get());let page=Math.round(pagePosition.get());if(success&&Math.abs(event.velocityX)>pageChangeVelocityThreshold){const forward=event.velocityX<0;const reversed=forward?distance<0:distance>0;page=reversed?startPage:startPage+(forward?1:-1);}else if(success&&Math.abs(distance)>pageChangePositionThreshold){page=startPage+(distance>0?1:-1);}goToPage(page,true,success?event.velocityX:0);})" };
let closure_15 = { code: "(function ZoomLayoutPagerNativeTsx8(){let[dragging,goToPage,pagePosition]=this.__closure;if(dragging.get())goToPage(Math.round(pagePosition.get()));})" };
let closure_16 = { code: "(function ZoomLayoutPagerNativeTsx9(){let[pagePosition]=this.__closure;return pagePosition.get();})" };
let closure_17 = { code: "(function ZoomLayoutPagerNativeTsx10(position){let[isPaging,onScroll,width]=this.__closure;var _onScroll;if(isPaging.get())(_onScroll=onScroll)===null||_onScroll===void 0||_onScroll(position*width);})" };
let closure_18 = { code: "(function ZoomLayoutPagerNativeTsx11(){let[selectedPage,isPaging]=this.__closure;return{page:selectedPage.get(),paging:isPaging.get()};})" };
let closure_19 = { code: "(function ZoomLayoutPagerNativeTsx12({page:page,paging:paging}){let[currentPageShared,firstPage,pageCount,goToPage]=this.__closure;if(!paging&&(page!==currentPageShared.get()||page>=firstPage+pageCount))goToPage(page,false);})" };
let closure_20 = { code: "(function ZoomLayoutPagerNativeTsx13(){let[pagePosition]=this.__closure;return{transform:[{translateX:-pagePosition.get()*100+\"%\"}]};})" };
const memoResult = react.memo(function ZoomLayoutPager(firstPage) {
  let obj7;
  let onBeginDrag;
  let onCreateGesture;
  let onEndDrag;
  let onMomentumBegin;
  let onMomentumEnd;
  let onPageChanged;
  let onScroll;
  let tmp11;
  let tmp12;
  let tmp13;
  let tmp14;
  let tmp15;
  let tmp16;
  let tmp17;
  let tmp19;
  let tmp20;
  let tmp21;
  let tmp22;
  let tmp23;
  let tmp24;
  let tmp25;
  let tmp26;
  let tmp27;
  let tmp28;
  let tmp29;
  let tmp30;
  let tmp31;
  let tmp32;
  let tmp33;
  let tmp34;
  let tmp38;
  let tmp39;
  let tmp40;
  let tmp41;
  let tmp42;
  let tmp43;
  let tmp45;
  let tmp46;
  let tmp47;
  let tmp48;
  let tmp49;
  let tmp50;
  let tmp51;
  let tmp52;
  let tmp56;
  let tmp57;
  let num = firstPage.firstPage;
  const ref = firstPage.ref;
  if (num === undefined) {
    num = 0;
  }
  const pageCount = firstPage.pageCount;
  let num2 = firstPage.pageChangePositionThreshold;
  if (num2 === undefined) {
    num2 = 0.3;
  }
  let num3 = firstPage.pageChangeVelocityThreshold;
  if (num3 === undefined) {
    num3 = 500;
  }
  const width = firstPage.width;
  const height = firstPage.height;
  const selectedPage = firstPage.selectedPage;
  const isPaging = firstPage.isPaging;
  let num4 = firstPage.renderAheadCount;
  if (num4 === undefined) {
    num4 = 1;
  }
  ({ onRenderPage: closure_9, onPageChanged } = firstPage);
  ({ onScroll, onBeginDrag } = firstPage);
  ({ onEndDrag, onMomentumBegin, onMomentumEnd, onCreateGesture } = firstPage);
  const gestureRef = firstPage.gestureRef;
  const gestureEnabled = firstPage.gestureEnabled;
  let callback1;
  let callback2;
  let memo;
  let closure_25;
  let closure_26;
  obj = width;
  let tmp = num3(width.useState(() => selectedPage.get()), 2);
  const first = tmp[0];
  closure_16 = tmp[1];
  let tmp3 = num;
  let tmp4 = num2;
  let obj2 = num(num2[5]);
  const sharedValue = obj2.useSharedValue(first);
  const obj3 = num(num2[5]);
  const sharedValue1 = obj3.useSharedValue(first);
  const obj4 = num(num2[5]);
  const sharedValue2 = obj4.useSharedValue(first);
  const obj5 = num(num2[5]);
  const sharedValue3 = obj5.useSharedValue(false);
  let bound = Math.max(num, num + pageCount - 1);
  let items = [onPageChanged];
  const callback = width.useCallback((arg0) => {
    closure_16(arg0);
    if (onPageChanged != null) {
      onPageChanged(arg0);
    }
  }, items);
  let items1 = [num4, , , , , , ];
  const useCallback = width.useCallback;
  items1[1] = num(num2[5]).cancelAnimation;
  items1[2] = sharedValue1;
  items1[3] = sharedValue3;
  items1[4] = onEndDrag;
  items1[5] = onMomentumEnd;
  items1[6] = isPaging;
  let c0;
  let c1;
  let c2;
  let c3;
  let c4;
  let c5;
  [tmp11, tmp12, tmp13, tmp14, tmp15, tmp16, tmp17] = items1;
  class ZoomLayoutPagerNativeTsx1 {
    constructor() {
      _undefined(c1);
      obj = _undefined2;
      if (_undefined2.get()) {
        const result = obj.set(false);
        if (_undefined3 != null) {
          _undefined3();
        }
      }
      if (_undefined4 != null) {
        _undefined4();
      }
      const result1 = _undefined5.set(false);
    }
  }
  let items2 = [tmp12, tmp13, tmp14, tmp15, tmp16, tmp17];
  ZoomLayoutPagerNativeTsx1.__closure = items2;
  ZoomLayoutPagerNativeTsx1.__workletHash = 6784301185556;
  ZoomLayoutPagerNativeTsx1.__initData = tmp11;
  let items3 = [sharedValue1, sharedValue3, onEndDrag, onMomentumEnd, isPaging];
  callback1 = useCallback(ZoomLayoutPagerNativeTsx1, items3);
  let items4 = [onPageChanged, callback1, num, bound, sharedValue, , , , , , , , , , , ];
  const useCallback2 = obj.useCallback;
  items4[5] = tmp3(tmp4[6]).scheduleOnRN;
  items4[6] = callback;
  items4[7] = isPaging;
  items4[8] = onMomentumBegin;
  items4[9] = sharedValue1;
  items4[10] = tmp3(tmp4[7]).withSpring;
  items4[11] = isPaging;
  items4[12] = width;
  items4[13] = closure_9;
  items4[14] = onScroll;
  items4[15] = onMomentumEnd;
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  c4 = undefined;
  c5 = undefined;
  let c6;
  let c7;
  let c8;
  let c9;
  let c10;
  let c11;
  let c12;
  let c13;
  let c14;
  [tmp19, tmp20, tmp21, tmp22, tmp23, tmp24, tmp25, tmp26, tmp27, tmp28, tmp29, tmp30, tmp31, tmp32, tmp33, tmp34] = items4;
  class ZoomLayoutPagerNativeTsx3 {
    constructor(arg0) {
      let tmp23;
      let tmp24;
      let tmp25;
      let tmp26;
      let tmp27;
      let tmp28;
      let flag = arg1;
      if (arg1 === undefined) {
        flag = true;
      }
      num = arg2;
      if (arg2 === undefined) {
        num = 0;
      }
      let tmp = _undefined();
      bound = Math.max(c1, Math.min(c2, arg0));
      let result = _undefined2.set(bound);
      _undefined3(c5, bound);
      if (flag) {
        const tmp9 = _undefined4;
        const result1 = _undefined4.set(true);
        if (_undefined5 != null) {
          _undefined5();
        }
        obj = { velocity: -num / c11 };
        set = _undefined6.set;
        const merged = Object.assign(c10);
        const items = [c12, c13, bound, c11, tmp9, c14];
        _undefined = undefined;
        c1 = undefined;
        c2 = undefined;
        _undefined2 = undefined;
        _undefined3 = undefined;
        [tmp23, tmp24, tmp25, tmp26, tmp27, tmp28] = items;
        const tmp14 = c9;
        class ZoomLayoutPagerNativeTsx2 {
          constructor(arg0) {
            tmp = arg0;
            if (tmp) {
              tmp3 = null;
              if (closure_0 != null) {
                tmp4 = closure_1;
                tmp5 = closure_2;
                tmp2Result = tmp2(closure_1 * closure_2);
              }
              tmp7 = closure_3;
              flag = false;
              result = closure_3.set(false);
              if (closure_4 != null) {
                tmp9Result = tmp9();
              }
            }
            return;
          }
        }
        const items1 = [tmp24, tmp25, tmp26, tmp27, tmp28];
        ZoomLayoutPagerNativeTsx2.__closure = items1;
        ZoomLayoutPagerNativeTsx2.__workletHash = 7743549908746;
        ZoomLayoutPagerNativeTsx2.__initData = tmp23;
        const result2 = set(tmp14(bound, obj, "respect-motion-settings", ZoomLayoutPagerNativeTsx2));
      } else {
        const result3 = _undefined6.set(bound);
        if (c13 != null) {
          tmp7(bound * c11);
        }
      }
    }
  }
  let items5 = [tmp20, tmp21, tmp22, tmp23, tmp24, tmp25, tmp26, tmp27, tmp28, tmp29, tmp30, tmp31, tmp32, tmp33, tmp34];
  ZoomLayoutPagerNativeTsx3.__closure = items5;
  ZoomLayoutPagerNativeTsx3.__workletHash = 14913875245269;
  ZoomLayoutPagerNativeTsx3.__initData = tmp19;
  let items6 = [callback1, num, bound, sharedValue, callback, isPaging, onMomentumBegin, sharedValue1, width, onScroll, onMomentumEnd];
  callback2 = useCallback2(ZoomLayoutPagerNativeTsx3, items6);
  let items7 = [gestureRef, gestureEnabled, callback1, sharedValue2, sharedValue1, sharedValue3, isPaging, onBeginDrag, num, bound, width, num2, num3, callback2];
  memo = obj.useMemo(() => {
    let tmp;
    let tmp10;
    let tmp11;
    let tmp12;
    let tmp13;
    let tmp14;
    let tmp15;
    let tmp16;
    let tmp17;
    let tmp18;
    let tmp2;
    let tmp20;
    let tmp21;
    let tmp22;
    let tmp23;
    let tmp24;
    let tmp25;
    let tmp26;
    let tmp27;
    let tmp28;
    let tmp29;
    let tmp6;
    let tmp7;
    let tmp8;
    let tmp9;
    const Gesture = LegacyBaseButton.Gesture;
    const PanResult = Gesture.Pan();
    const withRefResult = PanResult.withRef(gestureRef);
    const maxPointersResult = withRefResult.maxPointers(1);
    const items = [closure_11, gestureEnabled];
    let c0;
    [tmp, tmp2] = items;
    const activeOffsetXResult = maxPointersResult.activeOffsetX([-10, 10]);
    const failOffsetYResult = activeOffsetXResult.failOffsetY([-10, 10]);
    class ZoomLayoutPagerNativeTsx4 {
      constructor(arg0, arg1) {
        if (!closure_0.get()) {
          tmp = arg1;
          failResult = arg1.fail();
        }
        return;
      }
    }
    const items1 = [tmp2];
    ZoomLayoutPagerNativeTsx4.__closure = items1;
    ZoomLayoutPagerNativeTsx4.__workletHash = 8449633442098;
    ZoomLayoutPagerNativeTsx4.__initData = tmp;
    const items2 = [closure_12, callback1, , , , , ];
    const tmp3 = sharedValue2;
    items2[2] = sharedValue2;
    items2[3] = sharedValue1;
    items2[4] = sharedValue3;
    items2[5] = isPaging;
    items2[6] = onBeginDrag;
    c0 = undefined;
    let c1;
    let c2;
    let c3;
    let c4;
    let c5;
    [tmp6, tmp7, tmp8, tmp9, tmp10, tmp11, tmp12] = items2;
    const onTouchesDownResult = failOffsetYResult.onTouchesDown(ZoomLayoutPagerNativeTsx4);
    class ZoomLayoutPagerNativeTsx5 {
      constructor() {
        tmp = closure_0();
        result = closure_1.set(closure_2.get());
        result1 = closure_3.set(true);
        result2 = closure_4.set(true);
        if (closure_5 != null) {
          tmp5 = closure_5();
        }
        return;
      }
    }
    const items3 = [tmp7, tmp8, tmp9, tmp10, tmp11, tmp12];
    ZoomLayoutPagerNativeTsx5.__closure = items3;
    ZoomLayoutPagerNativeTsx5.__workletHash = 5067106881246;
    ZoomLayoutPagerNativeTsx5.__initData = tmp6;
    const items4 = [closure_13, tmp3, width, num, bound, tmp4];
    c0 = undefined;
    c1 = undefined;
    c2 = undefined;
    c3 = undefined;
    c4 = undefined;
    [tmp13, tmp14, tmp15, tmp16, tmp17, tmp18] = items4;
    const onStartResult = onTouchesDownResult.onStart(ZoomLayoutPagerNativeTsx5);
    const tmp5 = sharedValue3;
    class ZoomLayoutPagerNativeTsx6 {
      constructor(arg0) {
        diff = closure_0.get() - arg0.translationX / closure_1;
        tmp2 = closure_2;
        if (diff < closure_2) {
          num2 = 0.3;
          sum = tmp2 + 0.3 * (diff - tmp2);
        } else {
          tmp3 = closure_3;
          sum = diff;
          if (diff > closure_3) {
            num = 0.3;
            sum = tmp3 + 0.3 * (diff - tmp3);
          }
        }
        result = closure_4.set(sum);
        return;
      }
    }
    const items5 = [tmp14, tmp15, tmp16, tmp17, tmp18];
    ZoomLayoutPagerNativeTsx6.__closure = items5;
    ZoomLayoutPagerNativeTsx6.__workletHash = 7656086723157;
    ZoomLayoutPagerNativeTsx6.__initData = tmp13;
    const items6 = [closure_14, tmp4, tmp3, num3, num2, callback2];
    c0 = undefined;
    c1 = undefined;
    c2 = undefined;
    c3 = undefined;
    c4 = undefined;
    [tmp20, tmp21, tmp22, tmp23, tmp24, tmp25] = items6;
    const onUpdateResult = onStartResult.onUpdate(ZoomLayoutPagerNativeTsx6);
    class ZoomLayoutPagerNativeTsx7 {
      constructor(arg0, arg1) {
        value = closure_0.get();
        diff = value - closure_1.get();
        rounded = Math.round(closure_1.get());
        rounded1 = Math.round(closure_0.get());
        if (arg1) {
          _Math = Math;
          tmp5 = closure_2;
          if (Math.abs(arg0.velocityX) > closure_2) {
            num3 = 0;
            tmp8 = arg0.velocityX < 0;
            sum = rounded;
            if (!(tmp8 ? diff < 0 : diff > 0)) {
              num4 = -1;
              if (tmp8) {
                num4 = 1;
              }
              sum = rounded + num4;
            }
            rounded1 = sum;
          }
          num5 = 0;
          tmp10 = closure_4;
          if (arg1) {
            num5 = arg0.velocityX;
          }
          flag = true;
          tmp10Result = tmp10(rounded1, true, num5);
          return;
        }
        tmp6 = arg1;
        if (tmp6) {
          _Math2 = Math;
          tmp7 = closure_3;
          tmp6 = Math.abs(diff) > closure_3;
        }
        if (tmp6) {
          num = -1;
          num2 = 0;
          if (diff > 0) {
            num = 1;
          }
          rounded1 = rounded + num;
        }
        return;
      }
    }
    const items7 = [tmp21, tmp22, tmp23, tmp24, tmp25];
    ZoomLayoutPagerNativeTsx7.__closure = items7;
    ZoomLayoutPagerNativeTsx7.__workletHash = 15334797036292;
    ZoomLayoutPagerNativeTsx7.__initData = tmp20;
    const items8 = [closure_15, tmp5, callback2, tmp4];
    c0 = undefined;
    c1 = undefined;
    c2 = undefined;
    [tmp26, tmp27, tmp28, tmp29] = items8;
    const onEndResult = onUpdateResult.onEnd(ZoomLayoutPagerNativeTsx7);
    class ZoomLayoutPagerNativeTsx8 {
      constructor() {
        if (closure_0.get()) {
          tmp = closure_1;
          tmp2 = globalThis;
          _Math = Math;
          tmp3 = closure_2;
          tmp4 = closure_1(Math.round(closure_2.get()));
        }
        return;
      }
    }
    const items9 = [tmp27, tmp28, tmp29];
    ZoomLayoutPagerNativeTsx8.__closure = items9;
    ZoomLayoutPagerNativeTsx8.__workletHash = 7617006614372;
    ZoomLayoutPagerNativeTsx8.__initData = tmp26;
    return onEndResult.onFinalize(ZoomLayoutPagerNativeTsx8);
  }, items7);
  let items8 = [onCreateGesture, memo];
  const memo1 = obj.useMemo(() => {
    let tmpResult;
    if (onCreateGesture != null) {
      tmpResult = tmp(memo);
    }
    if (tmpResult == null) {
      tmpResult = memo;
    }
    return tmpResult;
  }, items8);
  let items9 = [closure_16, sharedValue1];
  c0 = undefined;
  [tmp38, tmp39] = items9;
  const tmp3Result = tmp3(tmp4[5]);
  class ZoomLayoutPagerNativeTsx9 {
    constructor() {
      return _undefined.get();
    }
  }
  const items10 = [tmp39];
  ZoomLayoutPagerNativeTsx9.__closure = items10;
  ZoomLayoutPagerNativeTsx9.__workletHash = 13462531897028;
  ZoomLayoutPagerNativeTsx9.__initData = tmp38;
  const items11 = [sharedValue, isPaging, onScroll, width];
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  [tmp40, tmp41, tmp42, tmp43] = items11;
  class ZoomLayoutPagerNativeTsx10 {
    constructor(arg0) {
      if (_undefined.get()) {
        if (c1 != null) {
          tmp(arg0 * c2);
        }
      }
    }
  }
  const items12 = [tmp41, tmp42, tmp43];
  ZoomLayoutPagerNativeTsx10.__closure = items12;
  ZoomLayoutPagerNativeTsx10.__workletHash = 6537398792622;
  ZoomLayoutPagerNativeTsx10.__initData = tmp40;
  const animatedReaction = tmp3Result.useAnimatedReaction(ZoomLayoutPagerNativeTsx9, ZoomLayoutPagerNativeTsx10);
  const items13 = [sharedValue1, selectedPage, isPaging];
  c0 = undefined;
  c1 = undefined;
  [tmp45, tmp46, tmp47] = items13;
  const tmp3Result3 = tmp3(tmp4[5]);
  class ZoomLayoutPagerNativeTsx11 {
    constructor() {
      obj = { page: _undefined.get(), paging: _undefined2.get() };
      return obj;
    }
  }
  const items14 = [tmp46, tmp47];
  ZoomLayoutPagerNativeTsx11.__closure = items14;
  ZoomLayoutPagerNativeTsx11.__workletHash = 12937330645255;
  ZoomLayoutPagerNativeTsx11.__initData = tmp45;
  const items15 = [sharedValue2, sharedValue, num, pageCount, callback2];
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  [tmp48, tmp49, tmp50, tmp51, tmp52] = items15;
  class ZoomLayoutPagerNativeTsx12 {
    constructor(arg0) {
      let page;
      let paging;
      ({ page, paging } = arg0);
      let tmp = !paging;
      if (tmp) {
        tmp = page !== _undefined.get() || page >= c1 + c2;
        const tmp3 = page !== _undefined.get() || page >= c1 + c2;
      }
      if (tmp) {
        _undefined2(page, false);
      }
    }
  }
  const items16 = [tmp49, tmp50, tmp51, tmp52];
  ZoomLayoutPagerNativeTsx12.__closure = items16;
  ZoomLayoutPagerNativeTsx12.__workletHash = 13333240995776;
  ZoomLayoutPagerNativeTsx12.__initData = tmp48;
  const animatedReaction1 = tmp3Result3.useAnimatedReaction(ZoomLayoutPagerNativeTsx11, ZoomLayoutPagerNativeTsx12);
  const imperativeHandle = obj.useImperativeHandle(ref, () => {
    obj = {
      goToPage(arg0) {
        let flag = arg1;
        if (arg1 === undefined) {
          flag = true;
        }
        obj = num(num2[6]);
        return obj.scheduleOnUI(callback2, arg0, flag);
      },
      getCurrentPage() {
        return sharedValue.get();
      }
    };
    return obj;
  });
  const items17 = [first, num4, num, pageCount];
  const memo2 = obj.useMemo(() => {
    let bound1;
    const items = [];
    bound = Math.max(num, first - num4);
    if (bound <= Math.min(num + pageCount - 1, first + num4)) {
      do {
        let arr = items.push(bound);
        bound = bound + 1;
        let _Math = Math;
        bound1 = Math.min(num + pageCount - 1, first + num4);
      } while (bound <= bound1);
    }
    return items;
  }, items17);
  const items18 = [width, height];
  const items19 = [width, height];
  const memo3 = obj.useMemo(() => {
    size = { overflow: "hidden", width, height };
    return size;
  }, items18);
  closure_25 = obj.useMemo(() => {
    size = { position: "absolute", top: 0, width, height };
    return size;
  }, items19);
  const items20 = [sharedValue3, sharedValue1];
  c0 = undefined;
  [tmp56, tmp57] = items20;
  const tmp3Result4 = tmp3(tmp4[5]);
  class ZoomLayoutPagerNativeTsx13 {
    constructor() {
      let items;
      obj = { transform: items };
      items = [{ translateX: `${100 * -c0.get()}%` }];
      ({ translateX: `${100 * -c0.get()}%` });
      return obj;
    }
  }
  const items21 = [tmp57];
  ZoomLayoutPagerNativeTsx13.__closure = items21;
  ZoomLayoutPagerNativeTsx13.__workletHash = 935818257811;
  ZoomLayoutPagerNativeTsx13.__initData = tmp56;
  closure_26 = tmp3Result4.useAnimatedStyle(ZoomLayoutPagerNativeTsx13);
  const obj6 = { gesture: memo1, children: selectedPage(height, obj7) };
  obj7 = {
    collapsable: false,
    style: memo3,
    children: memo2.map((item) => {
      let items;
      let str;
      obj = { accessibilityElementsHidden: item !== first, importantForAccessibility: str, style: items, children: closure_9(item) };
      str = "no-hide-descendants";
      View = _modDef1662.View;
      const tmp = jsx;
      if (item === first) {
        str = "auto";
      }
      items = [closure_25, , ];
      const obj2 = { left: item * width };
      items[1] = obj2;
      items[2] = closure_26;
      return tmp(View, obj, item);
    })
  };
  const GestureDetector = tmp3(tmp4[8]).GestureDetector;
  return selectedPage(GestureDetector, obj6);
});
let size = size_mod;
let result = size.fileFinishedImporting("modules/zoom_layout/ZoomLayoutPager.native.tsx");

export default memoResult;
