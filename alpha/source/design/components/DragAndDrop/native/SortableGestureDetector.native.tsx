// Module ID: 15013
// Function ID: 15014
// Name: SortableGestureDetector
// Dependencies: [32, 19, 21, 1659, 15007, 15014, 13063, 15015, 7023, 1712, 6710, 15016, 2]
// Exports: SortableGestureDetector

// Module 15013 (SortableGestureDetector)
import _mod1712 from "module_1712" /* 1712 */;
import LegacyBaseButton from "LegacyBaseButton" /* 7023 */;
import SortableAnnouncements from "SortableAnnouncements" /* 15014 */;
import SortableHaptics from "SortableHaptics" /* 15015 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import size_mod from "module_2" /* 2 */;

let absolute, activateResult, activateResult1, failResult, failResult1, flag, initialX, map, merged2, nativeEvent, obj1, point, ref, set, set2, set2Result, set3, set3Result, str2, str3, str4, str5, str6, tmp14, tmp15, tmp27;

let hasOwnProperty;
let metroRequire;
({ jsx: hasOwnProperty, jsxs: metroRequire } = Fragment);
let c7 = 160;
let closure_8 = { code: "(function SortableGestureDetectorNativeTsx1(touch){let[measure,scrollerRef,dragRegion]=this.__closure;const layout=measure(scrollerRef);if(layout==null)return;const pageX=touch.absoluteX-touch.x;const pageY=touch.absoluteY-touch.y;dragRegion.set({top:pageY,bottom:pageY+layout.height,left:pageX,right:pageX+layout.width,height:layout.height,width:layout.width});})" };
let closure_9 = { code: "(function SortableGestureDetectorNativeTsx2(absoluteX,absoluteY){let[panItems,dragSource,scrollPosition,dragRegion]=this.__closure;var _dragSource$get$id,_dragSource$get,_dragSource$get$heigh,_dragSource$get2;const listHeightAdjustment=panItems.current.has((_dragSource$get$id=(_dragSource$get=dragSource.get())===null||_dragSource$get===void 0?void 0:_dragSource$get.id)!==null&&_dragSource$get$id!==void 0?_dragSource$get$id:'')?0:(_dragSource$get$heigh=(_dragSource$get2=dragSource.get())===null||_dragSource$get2===void 0?void 0:_dragSource$get2.height)!==null&&_dragSource$get$heigh!==void 0?_dragSource$get$heigh:0;const currentScrollPosition=scrollPosition.get();const top=Math.min(Math.max(absoluteY-dragRegion.get().top,0),dragRegion.get().bottom-20);const left=absoluteX-dragRegion.get().left;for(const[id,{layout:layout,disabled:disabled,recyclerKey:recyclerKey}]of panItems.current.entries()){if(layout.top<=top+currentScrollPosition+listHeightAdjustment&&layout.bottom>=top+currentScrollPosition+listHeightAdjustment&&layout.left<=left&&layout.right>=left){const overPercentageX=(left-layout.left)/layout.width;const overPercentageY=(top-(layout.top-currentScrollPosition))/layout.height;return{id:id,...layout,overPercentageX:overPercentageX,overPercentageY:overPercentageY,disabled:disabled,recyclerKey:recyclerKey};}}return null;})" };
let closure_10 = { code: "(function SortableGestureDetectorNativeTsx3({timeSincePreviousFrame:timeSincePreviousFrame}){let[gestureState,pushScrollAccumulatedTime,MS_PER_FRAME_60FPS,pushScroll,scrollTo,scrollerRef,roundToNearestPixel,scrollPosition]=this.__closure;if(timeSincePreviousFrame==null||timeSincePreviousFrame<=0||gestureState.get().mode!=='drag'){return;}pushScrollAccumulatedTime.set(pushScrollAccumulatedTime.get()+timeSincePreviousFrame);if(pushScrollAccumulatedTime.get()<MS_PER_FRAME_60FPS){return;}const scrollSpeed=1000*pushScroll.get();const timeInSeconds=pushScrollAccumulatedTime.get()/1000;pushScrollAccumulatedTime.set(0);scrollTo(scrollerRef,0,Math.max(roundToNearestPixel(scrollPosition.get()+timeInSeconds*scrollSpeed),0),false);})" };
let closure_11 = { code: "(function SortableGestureDetectorNativeTsx4(event,manager){let[updateDragRegion,gestureState,dragRegion,scheduleOnRN,handleTouchesDown]=this.__closure;var _touch$absoluteY;const touch=event.changedTouches[0];if(touch!=null){updateDragRegion(touch);}const pointerY=(_touch$absoluteY=touch===null||touch===void 0?void 0:touch.absoluteY)!==null&&_touch$absoluteY!==void 0?_touch$absoluteY:0;if(touch==null||gestureState.get().mode==='cancel'||pointerY<dragRegion.get().top||pointerY>dragRegion.get().bottom){manager.fail();}else if(event.changedTouches.length===1){scheduleOnRN(handleTouchesDown,touch.absoluteX,touch.absoluteY);}})" };
let closure_12 = { code: "(function SortableGestureDetectorNativeTsx5(event,manager){let[gestureState]=this.__closure;if(gestureState.get().mode==='cancel'){manager.fail();}})" };
let closure_13 = { code: "(function SortableGestureDetectorNativeTsx6({absoluteX:absoluteX,absoluteY:absoluteY}){let[longPressActivated,gestureState,scheduleOnRN,handleLongPress]=this.__closure;longPressActivated.set(true);if(gestureState.get().mode!=='cancel'){scheduleOnRN(handleLongPress,absoluteX,absoluteY);}})" };
let closure_14 = { code: "(function SortableGestureDetectorNativeTsx7(){let[gestureState,scheduleOnRN,handleGestureEnd]=this.__closure;if(gestureState.get().mode==='cancel'||gestureState.get().mode==='pressed'){scheduleOnRN(handleGestureEnd,'cancel');}})" };
let closure_15 = { code: "(function SortableGestureDetectorNativeTsx8(){let[gestureState,scheduleOnRN,handleGestureEnd]=this.__closure;if(gestureState.get().mode==null||gestureState.get().mode==='cancel'){scheduleOnRN(handleGestureEnd,'cancel');}})" };
let closure_16 = { code: "(function SortableGestureDetectorNativeTsx9(event){let[longPressActivated,panTouchStart]=this.__closure;const touch=event.changedTouches[0];if(event.numberOfTouches!==1||touch==null)return;longPressActivated.set(false);panTouchStart.set({x:touch.absoluteX,y:touch.absoluteY});})" };
let closure_17 = { code: "(function SortableGestureDetectorNativeTsx10(event,manager){let[gestureState,longPressActivated,panTouchStart,LONG_PRESS_MAX_DISTANCE,hasContextMenu,panMinDistance,scheduleOnRN,handleDrag]=this.__closure;const touch=event.changedTouches[0];const _gestureState=gestureState.get();if(touch==null||_gestureState.mode==='cancel'){manager.fail();return;}if(!longPressActivated.get()){const start=panTouchStart.get();if(Math.hypot(touch.absoluteX-start.x,touch.absoluteY-start.y)>LONG_PRESS_MAX_DISTANCE){manager.fail();}return;}if(!(_gestureState.mode==='pressed'||_gestureState.mode==='pan'))return;const diffX=touch.absoluteX-_gestureState.initialX;const absDiffY=Math.abs(touch.absoluteY-_gestureState.absoluteY);if(hasContextMenu&&diffX>panMinDistance&&diffX>absDiffY){gestureState.set({..._gestureState,mode:'contextmenu',absoluteX:touch.absoluteX,absoluteY:touch.absoluteY});manager.activate();}else if(absDiffY>panMinDistance||diffX>panMinDistance){gestureState.set({..._gestureState,mode:'drag',initialX:touch.absoluteX,initialY:touch.absoluteY,absoluteX:touch.absoluteX,absoluteY:touch.absoluteY});manager.activate();scheduleOnRN(handleDrag,touch.absoluteX,touch.absoluteY);}else{gestureState.set({..._gestureState,mode:'pan'});}})" };
let closure_18 = { code: "(function SortableGestureDetectorNativeTsx11({absoluteX:absoluteX,absoluteY:absoluteY}){let[gestureState,dragRegion,listInsets,GESTURE_ACCELERATION_RANGE,scheduleOnRN,handleDrag]=this.__closure;if(gestureState.get().mode==='drag'){if(absoluteX!==gestureState.get().absoluteX||absoluteY!==gestureState.get().absoluteY){let{initialY:initialY,initialX:initialX}=gestureState.get();const minPushRange=dragRegion.get().top+listInsets.top+GESTURE_ACCELERATION_RANGE;const maxPushRange=dragRegion.get().bottom-listInsets.bottom-GESTURE_ACCELERATION_RANGE;if(initialY<minPushRange&&absoluteY>initialY){initialY=absoluteY;}else if(initialY>maxPushRange&&absoluteY<initialY){initialY=absoluteY;}gestureState.set({...gestureState.get(),absoluteX:absoluteX,absoluteY:absoluteY,initialY:initialY,initialX:initialX});scheduleOnRN(handleDrag,absoluteX,absoluteY);}}})" };
let closure_19 = { code: "(function SortableGestureDetectorNativeTsx12(){let[gestureState,scheduleOnRN,handleGestureEnd]=this.__closure;if(gestureState.get().mode==='drag'){scheduleOnRN(handleGestureEnd,'drop');}else{scheduleOnRN(handleGestureEnd,'cancel');}})" };
let closure_20 = { code: "(function SortableGestureDetectorNativeTsx13(){let[scheduleOnRN,handleGestureEnd]=this.__closure;scheduleOnRN(handleGestureEnd,'cancel');})" };
let size = size_mod;
let result = size.fileFinishedImporting("design/components/DragAndDrop/native/SortableGestureDetector.native.tsx");

export function SortableGestureDetector(simultaneousWith) {
  let GestureDetector;
  let children;
  let fastListRef;
  let items19;
  let items20;
  let listInsets;
  let obj12;
  let obj15;
  let renderDragPreview;
  let style;
  let tmp20;
  let tmp21;
  let tmp22;
  let tmp23;
  let tmp31;
  let tmp32;
  let tmp33;
  let tmp34;
  let tmp35;
  let tmp38Result;
  let tmp39;
  let tmp40;
  let tmp41;
  let tmp42;
  let tmp43;
  let tmp44;
  let tmp45;
  let tmp46;
  let tmp47;
  simultaneousWith = simultaneousWith.simultaneousWith;
  const longPressGestureRef = simultaneousWith.longPressGestureRef;
  const panGestureRef = simultaneousWith.panGestureRef;
  ({ listInsets, fastListRef } = simultaneousWith);
  let num = simultaneousWith.gap;
  ({ children, renderDragPreview, style } = simultaneousWith);
  if (num === undefined) {
    num = 0;
  }
  const onDragEnd = simultaneousWith.onDragEnd;
  let callback;
  let callback1;
  let callback2;
  let callback3;
  let callback4;
  let ref2;
  let callback5;
  let callback6;
  let callback7;
  let frameCallback;
  let callback9;
  let callback10;
  let callback11;
  let callback12;
  let callback13;
  let tmp = simultaneousWith;
  let tmp2 = panGestureRef;
  let obj = simultaneousWith(panGestureRef[3]);
  const animatedRef = obj.useAnimatedRef();
  let obj2 = simultaneousWith(panGestureRef[3]);
  const sharedValue = obj2.useSharedValue(simultaneousWith(panGestureRef[4]).INITIAL_GESTURE_STATE);
  let obj4 = simultaneousWith(panGestureRef[3]);
  const sharedValue1 = obj4.useSharedValue(0);
  let obj5 = simultaneousWith(panGestureRef[3]);
  const sharedValue2 = obj5.useSharedValue(0);
  let obj6 = simultaneousWith(panGestureRef[3]);
  const sharedValue3 = obj6.useSharedValue(0);
  let obj7 = simultaneousWith(panGestureRef[3]);
  const sharedValue4 = obj7.useSharedValue(false);
  let obj8 = simultaneousWith(panGestureRef[3]);
  const sharedValue5 = obj8.useSharedValue({ x: 0, y: 0 });
  let obj9 = num;
  let tmp9 = fastListRef(num.useState(null), 2);
  closure_12 = tmp9[1];
  let first = tmp9[0];
  const useRef = num.useRef;
  map = new Map();
  useRef(map);
  const obj10 = simultaneousWith(panGestureRef[3]);
  const sharedValue6 = obj10.useSharedValue(null);
  const obj11 = simultaneousWith(panGestureRef[3]);
  const sharedValue7 = obj11.useSharedValue(null);
  const rect = { top: 0, bottom: 0 };
  let merged = Object.assign(listInsets);
  let tmp16 = "drag" === sharedValue.get().mode;
  closure_17 = tmp16;
  const obj13 = simultaneousWith(panGestureRef[3]);
  const sharedValue8 = obj13.useSharedValue(false);
  ref = num.useRef(-1);
  let c20 = false;
  const obj14 = simultaneousWith(panGestureRef[3]);
  const sharedValue9 = obj14.useSharedValue({ top: 0, bottom: 0, left: 0, right: 0, height: 0, width: 0 });
  let items = [fastListRef, tmp16];
  const effect = num.useEffect(() => {
    if (null != fastListRef) {
      const current = fastListRef.current;
      if (current != null) {
        current.setDisableRecycling(closure_17);
      }
    }
  }, items);
  let items1 = [sharedValue2, , , ];
  const useCallback = num.useCallback;
  items1[1] = simultaneousWith(panGestureRef[3]).measure;
  items1[2] = animatedRef;
  items1[3] = sharedValue9;
  let c0;
  let c1;
  let c2;
  [tmp20, tmp21, tmp22, tmp23] = items1;
  class SortableGestureDetectorNativeTsx1 {
    constructor(absoluteX) {
      size = _undefined(c1);
      if (null != size) {
        const diff = absoluteX.absoluteX - absoluteX.x;
        const diff1 = absoluteX.absoluteY - absoluteX.y;
        const size1 = { top: diff1, bottom: diff1 + size.height, left: diff, right: diff + size.width, height: null, width: null };
        ({ height: obj.height, width: obj.width } = size);
        const result = _undefined2.set(size1);
      }
    }
  }
  let items2 = [tmp21, tmp22, tmp23];
  SortableGestureDetectorNativeTsx1.__closure = items2;
  SortableGestureDetectorNativeTsx1.__workletHash = 14905090338589;
  SortableGestureDetectorNativeTsx1.__initData = tmp20;
  let items3 = [sharedValue9, animatedRef];
  callback = useCallback(SortableGestureDetectorNativeTsx1, items3);
  callback1 = obj9.useCallback((arg0, arg1) => {
    const current = ref.current;
    const result = current.set(arg0, arg1);
  }, []);
  callback2 = obj9.useCallback((arg0) => {
    const current = ref.current;
    current.delete(arg0);
  }, []);
  callback3 = obj9.useCallback((arg0) => {
    const current = ref.current;
    const value = current.get(arg0);
    let accessibilityLabel;
    if (value != null) {
      accessibilityLabel = value.getAccessibilityLabel();
    }
    return accessibilityLabel;
  }, []);
  callback4 = obj9.useCallback(() => {
    const current = ref.current;
    const items = [...current.entries()];
    return items.sort((arg0, arg1) => {
      let tmp;
      let tmp2;
      [, tmp] = arg0;
      [, tmp2] = arg1;
      return tmp.layout.top - tmp2.layout.top;
    });
  }, []);
  ref2 = obj9.useRef(-1);
  let items4 = [callback4];
  callback5 = obj9.useCallback((arg0, arg1) => {
    let closure_0 = arg0;
    const obj = callback4();
    const findIndexResult = obj.findIndex((item) => {
      let tmp;
      [tmp] = item;
      return tmp === closure_0;
    });
    let sum = findIndexResult;
    if ("after" === arg1) {
      sum = findIndexResult + 1;
    }
    return sum;
  }, items4);
  let items5 = [callback4, onDragEnd];
  callback6 = obj9.useCallback((id, arg1) => {
    let first;
    let obj2;
    let closure_0 = id;
    const obj = callback4();
    const findIndexResult = obj.findIndex((item) => {
      let tmp;
      [tmp] = item;
      return tmp === closure_0;
    });
    if (-1 !== findIndexResult) {
      const tmp2 = obj["up" === arg1 ? findIndexResult - 1 : findIndexResult + 1];
      if (null != tmp2) {
        if (!tmp2[1].disabled) {
          [first, obj2] = tmp2;
          let str = "after";
          if ("up" === arg1) {
            str = "before";
          }
          if (onDragEnd != null) {
            const obj3 = { canceled: false, id, targetId: first, targetPosition: str };
            tmp7(obj3);
          }
          const obj4 = SortableAnnouncements;
          obj4.announceMoved(obj2.getAccessibilityLabel(), str);
        }
      }
    }
  }, items5);
  let items6 = [sharedValue3, ref, sharedValue6, sharedValue1, sharedValue9];
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  let c3;
  [tmp31, tmp32, tmp33, tmp34, tmp35] = items6;
  class SortableGestureDetectorNativeTsx2 {
    constructor(arg0, arg1) {
      let result;
      let result1;
      const current = _undefined.current;
      const has = current.has;
      const value = _undefined2.get();
      let str;
      const obj = _undefined2;
      const tmp = _undefined;
      if (value != null) {
        str = value.id;
      }
      if (str == null) {
        str = "";
      }
      num = 0;
      if (!has(str)) {
        const value3 = obj.get();
        let num2;
        if (value3 != null) {
          num2 = value3.height;
        }
        if (num2 == null) {
          num2 = 0;
        }
        num = num2;
      }
      const value4 = _undefined3.get();
      const bound = Math.max(arg1 - _undefined4.get().top, 0);
      const minResult = min(bound, _undefined4.get().bottom - 20);
      const diff = arg0 - _undefined4.get().left;
      const current2 = tmp.current;
      const entries = current2.entries();
      const obj2 = entries[Symbol.iterator]();
      while (obj2 !== undefined) {
        let tmp11 = fastListRef(tmp9, 2);
        let layout = tmp11[1].layout;
        size = layout;
        if (layout.top <= minResult + value4 + num) {
          if (size.bottom >= minResult + value4 + num) {
            if (size.left <= diff) {
              if (size.right >= diff) {
                let obj3 = { id: tmp12, overPercentageX: result, overPercentageY: result1, disabled: tmp13, recyclerKey: tmp14 };
                result = (diff - size.left) / size.width;
                result1 = (minResult - (size.top - value4)) / size.height;
                let merged = Object.assign(layout);
                obj2.return();
                return obj3;
              }
            }
          }
        }
        continue;
      }
      return null;
    }
  }
  let items7 = [tmp32, tmp33, tmp34, tmp35];
  SortableGestureDetectorNativeTsx2.__closure = items7;
  SortableGestureDetectorNativeTsx2.__workletHash = 5972034530458;
  SortableGestureDetectorNativeTsx2.__initData = tmp31;
  let items8 = [sharedValue9, sharedValue6, sharedValue1];
  callback7 = obj9.useCallback(SortableGestureDetectorNativeTsx2, items8);
  let items9 = [sharedValue4, sharedValue, sharedValue3, 16.666666666666668, sharedValue2, , , , ];
  const useFrameCallback = tmp(tmp2[3]).useFrameCallback;
  items9[5] = tmp(tmp2[3]).scrollTo;
  items9[6] = animatedRef;
  items9[7] = longPressGestureRef(tmp2[6]);
  items9[8] = sharedValue1;
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  let c4;
  let c5;
  let c6;
  let c7;
  [tmp39, tmp40, tmp41, tmp42, tmp43, tmp44, tmp45, tmp46, tmp47] = items9;
  const tmp38 = longPressGestureRef;
  class SortableGestureDetectorNativeTsx3 {
    constructor(timeSincePreviousFrame) {
      timeSincePreviousFrame = timeSincePreviousFrame.timeSincePreviousFrame;
      if (null != timeSincePreviousFrame) {
        if (timeSincePreviousFrame > 0) {
          if ("drag" === _undefined.get().mode) {
            const result = _undefined2.set(_undefined2.get() + timeSincePreviousFrame);
            if (_undefined2.get() >= c2) {
              const result1 = 1000 * _undefined3.get();
              const result2 = obj.get() / 1000;
              const result3 = obj.set(0);
              const _Math = Math;
              _undefined4(c5, 0, Math.max(_undefined5(_undefined6.get() + result2 * result1), 0), false);
            }
          }
        }
      }
    }
  }
  let items10 = [tmp40, tmp41, tmp42, tmp43, tmp44, tmp45, tmp46, tmp47];
  SortableGestureDetectorNativeTsx3.__closure = items10;
  SortableGestureDetectorNativeTsx3.__workletHash = 9674556346212;
  SortableGestureDetectorNativeTsx3.__initData = tmp39;
  frameCallback = useFrameCallback(SortableGestureDetectorNativeTsx3, false);
  let items11 = [sharedValue1, sharedValue8];
  let items12 = [sharedValue, callback7];
  const callback8 = obj9.useCallback((nativeEvent) => {
    let contentSize;
    let layoutMeasurement;
    if (null != nativeEvent.nativeEvent) {
      nativeEvent = nativeEvent.nativeEvent;
      const contentOffset = nativeEvent.contentOffset;
      ({ layoutMeasurement, contentSize } = nativeEvent);
      const obj = sharedValue1;
      if (sharedValue1.get() !== contentOffset.y) {
        let result = obj.set(contentOffset.y);
        const tmp = 0 === contentOffset.y || layoutMeasurement.height + contentOffset.y >= contentSize.height;
        if (!tmp) {
          const result1 = sharedValue8.set(true);
          const _clearTimeout = clearTimeout;
          clearTimeout(ref.current);
          const _setTimeout = setTimeout;
          ref.current = setTimeout(() => {
            const result = sharedValue8.set(false);
          }, 100);
        }
      }
    }
  }, items11);
  callback9 = obj9.useCallback((arg0, arg1) => {
    const tmp = callback7(arg0, arg1);
    let id;
    if (tmp != null) {
      id = tmp.id;
    }
    if (null == id) {
      if (null == sharedValue.get().mode) {
        const obj2 = { mode: "cancel" };
        set = sharedValue.set;
        const merged = Object.assign(obj.get());
        const result = set(obj2);
      }
    }
  }, items12);
  let items13 = [sharedValue, sharedValue6, sharedValue7, sharedValue1, callback7, callback3, callback5];
  callback10 = obj9.useCallback((initialX, initialY) => {
    const tmp = callback7(initialX, initialY);
    if (null != tmp) {
      const obj2 = { mode: "pressed", initialY, initialX, absoluteY: initialY, absoluteX: initialX };
      const result = sharedValue.set(obj2);
      closure_12(tmp.id);
      const result1 = sharedValue6.set(tmp);
      const result2 = sharedValue7.set(null);
      const tmp12 = sharedValue7;
      if (!tmp.disabled) {
        const obj3 = { state: "self", pageY: tmp.top - sharedValue1.get() };
        set2 = tmp12.set;
        const merged = Object.assign(tmp);
        set2(obj3);
      }
      const obj4 = SortableHaptics;
      obj4.longPressHaptic();
      ref2.current = callback5(tmp.id, "self");
      const obj5 = SortableAnnouncements;
      obj5.announcePickUp(callback3(tmp.id));
    } else {
      const obj = { mode: null };
      set = sharedValue.set;
      const merged1 = Object.assign(sharedValue.get());
      const result3 = set(obj);
    }
  }, items13);
  let items14 = [sharedValue6, sharedValue7];
  callback11 = obj9.useCallback(() => {
    let result = sharedValue6.set(null);
    const result1 = sharedValue7.set(null);
    let tmp3 = closure_12(null);
    const animationFrame = requestAnimationFrame(() => {
      let obj;
      let tmp5;
      let updateLayoutResult;
      const tmp = ref.current[Symbol.iterator]();
      while (tmp !== undefined) {
        let tmp4 = fastListRef(tmp2, 2);
        [tmp5, obj] = tmp4;
        let current = ref.current;
        let obj2 = { layout: updateLayoutResult };
        updateLayoutResult = obj.updateLayout();
        set = current.set;
        let merged = Object.assign(obj);
        let result = set(tmp5, obj2);
        continue;
      }
    });
  }, items14);
  let items15 = [sharedValue2, sharedValue3, frameCallback, sharedValue, sharedValue6, sharedValue7, onDragEnd];
  callback12 = obj9.useCallback((arg0) => {
    let id1;
    let id3;
    let state2;
    const result = sharedValue2.set(0);
    const result1 = sharedValue3.set(0);
    const obj = frameCallback;
    if (frameCallback.isActive) {
      obj.setActive(false);
    }
    let tmp4 = "drop" === arg0;
    if (tmp4) {
      const obj2 = sharedValue6;
      if (null != sharedValue6.get()) {
        if (null != sharedValue7.get()) {
          const value = obj3.get();
          let state;
          if (value != null) {
            state = value.state;
          }
          if ("self" !== state) {
            const value8 = obj3.get();
            let state1;
            if (value8 != null) {
              state1 = value8.state;
            }
            if ("disabled" !== state1) {
              if (onDragEnd != null) {
                const value9 = obj2.get();
                let id;
                if (value9 != null) {
                  id = value9.id;
                }
                const obj4 = { canceled: false, id, targetId: id1, targetPosition: state2 };
                const value10 = obj3.get();
                id1 = undefined;
                if (value10 != null) {
                  id1 = value10.id;
                }
                const value11 = obj3.get();
                state2 = undefined;
                if (value11 != null) {
                  state2 = value11.state;
                }
                tmp15(obj4);
              }
              const obj6 = SortableHaptics;
              obj6.dragAndDropHaptic("end");
            }
            if (tmp4) {
              tmp4 = null != sharedValue6.get();
            }
            if (tmp4) {
              const obj7 = SortableAnnouncements;
              obj7.announceDrop();
            }
            const value12 = sharedValue.get();
            const tmp31 = sharedValue;
            if (null != value12.mode) {
              const obj5 = { mode: null };
              set = tmp31.set;
              const merged = Object.assign(value12);
              const result2 = set(obj5);
            }
          }
        }
      }
    }
    if (onDragEnd != null) {
      const value13 = sharedValue6.get();
      let id2;
      const obj9 = sharedValue6;
      if (value13 != null) {
        id2 = value13.id;
      }
      const obj8 = { canceled: true, id: id2, targetId: id3, targetPosition: "self" };
      const value14 = obj9.get();
      id3 = undefined;
      if (value14 != null) {
        id3 = value14.id;
      }
      tmp10(obj8);
    }
  }, items15);
  let items16 = [callback5, callback3, sharedValue8, sharedValue1, sharedValue9, sharedValue6, sharedValue7, sharedValue, sharedValue2, sharedValue3, frameCallback, callback7, , ];
  ({ top: arr17[12], bottom: arr17[13] } = rect);
  callback13 = obj9.useCallback((arg0, arg1) => {
    const obj = sharedValue6;
    if (null != sharedValue6.get()) {
      let num2;
      const value = sharedValue.get();
      const sum = sharedValue9.get().top + rect.top + c7;
      const diff = sharedValue9.get().bottom - rect.bottom - c7;
      if (arg1 < sum) {
        const _Math4 = Math;
        const _Math5 = Math;
        const _Math6 = Math;
        num2 = -1 * Math.max(Math.min(Math.min(value.initialY, sum) - arg1, tmp44) / tmp44, 0);
      } else {
        num2 = 0;
        if (arg1 > diff) {
          const _Math = Math;
          const _Math2 = Math;
          const _Math3 = Math;
          num2 = Math.max(Math.min(arg1 - Math.max(value.initialY, diff), tmp44) / tmp44, 0);
        }
      }
      const result = sharedValue2.set(num2);
      let isActive = 0 === num2;
      if (isActive) {
        const obj2 = frameCallback;
        if (frameCallback.isActive) {
          const result1 = sharedValue3.set(0);
          obj2.setActive(false);
        }
        const tmp13 = callback7(arg0, arg1);
        if (null != tmp13) {
          if (!tmp13.disabled) {
            if (!sharedValue8.get()) {
              const value4 = obj.get();
              let id;
              if (value4 != null) {
                id = value4.id;
              }
              if (id === tmp13.id) {
                const obj4 = { state: "self", pageY: tmp13.top - sharedValue1.get() };
                set2 = sharedValue7.set;
                const merged = Object.assign(tmp13);
                set2(obj4);
                ref2.current = callback5(tmp13.id, "self");
              } else {
                let str = "after";
                if (tmp13.overPercentageY < 0.5) {
                  str = "before";
                }
                const value5 = sharedValue7.get();
                let id1;
                if (value5 != null) {
                  id1 = value5.id;
                }
                if (id1 !== tmp13.id) {
                  const obj6 = { state: str, pageY: tmp13.top - sharedValue1.get() };
                  set = sharedValue7.set;
                  const merged1 = Object.assign(tmp13);
                  const result2 = set(obj6);
                  const obj5 = SortableHaptics;
                  obj5.dragAndDropHaptic("move");
                  const tmp30 = callback5(tmp13.id, str);
                  const tmp26 = require;
                  if (tmp30 !== ref2.current) {
                    ref2.current = tmp30;
                    const tmp26Result = tmp26(15014);
                    tmp26Result.announceMove(callback3(tmp13.id), str);
                  }
                } else {
                  const value6 = obj3.get();
                  let state;
                  if (value6 != null) {
                    state = value6.state;
                  }
                }
              }
            }
          }
        }
      }
      if (!isActive) {
        isActive = frameCallback.isActive;
      }
      if (!isActive) {
        frameCallback.setActive(true);
      }
    }
  }, items16);
  let items17 = [0, sharedValue, sharedValue9, simultaneousWith, longPressGestureRef, panGestureRef, sharedValue4, sharedValue5, false];
  ({ top: arr18[9], bottom: arr18[10] } = rect);
  items17[11] = callback;
  items17[12] = callback9;
  items17[13] = callback10;
  items17[14] = callback12;
  items17[15] = callback13;
  let items18 = [num, sharedValue, sharedValue9, sharedValue6, sharedValue7, sharedValue8, sharedValue1, callback11, callback1, callback2, callback6];
  const memo = obj9.useMemo(() => {
    let tmp10;
    let tmp11;
    let tmp12;
    let tmp13;
    let tmp16;
    let tmp17;
    let tmp18;
    let tmp19;
    let tmp20;
    let tmp23;
    let tmp24;
    let tmp25;
    let tmp26;
    let tmp28;
    let tmp29;
    let tmp30;
    let tmp31;
    let tmp40;
    let tmp41;
    let tmp42;
    let tmp45;
    let tmp46;
    let tmp47;
    let tmp48;
    let tmp49;
    let tmp50;
    let tmp51;
    let tmp52;
    let tmp53;
    let tmp55;
    let tmp56;
    let tmp57;
    let tmp58;
    let tmp59;
    let tmp6;
    let tmp60;
    let tmp61;
    let tmp63;
    let tmp64;
    let tmp65;
    let tmp66;
    let tmp68;
    let tmp69;
    let tmp7;
    let tmp70;
    let tmp8;
    let tmp9;
    let tmp = require;
    let tmp2 = dependencyMap;
    const Gesture = LegacyBaseButton.Gesture;
    const LongPressResult = Gesture.LongPress();
    const minDurationResult = LongPressResult.minDuration(250);
    const maxDistanceResult = minDurationResult.maxDistance(10);
    let result = maxDistanceResult.shouldCancelWhenOutside(false);
    const items = [closure_11, callback, , , , ];
    items[2] = sharedValue;
    items[3] = sharedValue9;
    const onTouchesDown = result.onTouchesDown;
    items[4] = _mod1712.scheduleOnRN;
    items[5] = callback9;
    let c0;
    let c1;
    let c2;
    let c3;
    let c4;
    [tmp6, tmp7, tmp8, tmp9, tmp10, tmp11] = items;
    const tmp5 = sharedValue9;
    class SortableGestureDetectorNativeTsx4 {
      constructor(arg0, arg1) {
        first = arg0.changedTouches[0];
        if (null != first) {
          tmp2 = closure_0;
          tmp3 = closure_0(first);
        }
        num = undefined;
        if (first != null) {
          num = first.absoluteY;
        }
        if (num == null) {
          num = 0;
        }
        if (null != first) {
          tmp4 = closure_1;
          str = "cancel";
          if ("cancel" !== closure_1.get().mode) {
            obj = closure_2;
            if (num >= closure_2.get().top) {
              if (num <= obj.get().bottom) {
                num2 = 1;
                if (1 === arg0.changedTouches.length) {
                  tmp5 = closure_3;
                  tmp6 = closure_4;
                  tmp7 = closure_3(closure_4, first.absoluteX, first.absoluteY);
                }
              }
              return;
            }
          }
        }
        failResult = arg1.fail();
        return;
      }
    }
    const items1 = [tmp7, tmp8, tmp9, tmp10, tmp11];
    SortableGestureDetectorNativeTsx4.__closure = items1;
    SortableGestureDetectorNativeTsx4.__workletHash = 9637869121636;
    SortableGestureDetectorNativeTsx4.__initData = tmp6;
    const items2 = [closure_12, tmp4];
    c0 = undefined;
    [tmp12, tmp13] = items2;
    const onTouchesDownResult = onTouchesDown(SortableGestureDetectorNativeTsx4);
    class SortableGestureDetectorNativeTsx5 {
      constructor(arg0, arg1) {
        if ("cancel" === closure_0.get().mode) {
          tmp = arg1;
          failResult = arg1.fail();
        }
        return;
      }
    }
    const items3 = [tmp13];
    SortableGestureDetectorNativeTsx5.__closure = items3;
    SortableGestureDetectorNativeTsx5.__workletHash = 11671363144016;
    SortableGestureDetectorNativeTsx5.__initData = tmp12;
    const items4 = [closure_13, , , , ];
    items4[1] = sharedValue4;
    items4[2] = sharedValue;
    const onStart = onTouchesDownResult.onTouchesMove(SortableGestureDetectorNativeTsx5).onStart;
    onTouchesDownResult.onTouchesMove(SortableGestureDetectorNativeTsx5);
    items4[3] = _mod1712.scheduleOnRN;
    items4[4] = callback10;
    c0 = undefined;
    c1 = undefined;
    c2 = undefined;
    c3 = undefined;
    [tmp16, tmp17, tmp18, tmp19, tmp20] = items4;
    class SortableGestureDetectorNativeTsx6 {
      constructor(arg0) {
        ({ absoluteX, absoluteY } = arg0);
        result = closure_0.set(true);
        if ("cancel" !== closure_1.get().mode) {
          tmp2 = closure_2;
          tmp3 = closure_3;
          tmp4 = closure_2(closure_3, absoluteX, absoluteY);
        }
        return;
      }
    }
    const items5 = [tmp17, tmp18, tmp19, tmp20];
    SortableGestureDetectorNativeTsx6.__closure = items5;
    SortableGestureDetectorNativeTsx6.__workletHash = 12875072961444;
    SortableGestureDetectorNativeTsx6.__initData = tmp16;
    const items6 = [closure_14, tmp4, , ];
    const onEnd = onStart(SortableGestureDetectorNativeTsx6).onEnd;
    onStart(SortableGestureDetectorNativeTsx6);
    items6[2] = _mod1712.scheduleOnRN;
    items6[3] = callback12;
    c0 = undefined;
    c1 = undefined;
    c2 = undefined;
    [tmp23, tmp24, tmp25, tmp26] = items6;
    class SortableGestureDetectorNativeTsx7 {
      constructor() {
        obj = closure_0;
        tmp = "cancel" !== closure_0.get().mode;
        if (tmp) {
          str = "pressed";
          tmp = "pressed" !== obj.get().mode;
        }
        if (!tmp) {
          tmp2 = closure_1;
          tmp3 = closure_2;
          tmp4 = closure_1(closure_2, "cancel");
        }
        return;
      }
    }
    const items7 = [tmp24, tmp25, tmp26];
    SortableGestureDetectorNativeTsx7.__closure = items7;
    SortableGestureDetectorNativeTsx7.__workletHash = 12762364735627;
    SortableGestureDetectorNativeTsx7.__initData = tmp23;
    const items8 = [closure_15, tmp4, , ];
    const onTouchesCancelled = onEnd(SortableGestureDetectorNativeTsx7).onTouchesCancelled;
    onEnd(SortableGestureDetectorNativeTsx7);
    items8[2] = _mod1712.scheduleOnRN;
    items8[3] = callback12;
    c0 = undefined;
    c1 = undefined;
    c2 = undefined;
    [tmp28, tmp29, tmp30, tmp31] = items8;
    class SortableGestureDetectorNativeTsx8 {
      constructor() {
        obj = closure_0;
        tmp = null != closure_0.get().mode;
        if (tmp) {
          str = "cancel";
          tmp = "cancel" !== obj.get().mode;
        }
        if (!tmp) {
          tmp2 = closure_1;
          tmp3 = closure_2;
          str2 = "cancel";
          tmp4 = closure_1(closure_2, "cancel");
        }
        return;
      }
    }
    const items9 = [tmp29, tmp30, tmp31];
    SortableGestureDetectorNativeTsx8.__closure = items9;
    SortableGestureDetectorNativeTsx8.__workletHash = 1013560113732;
    SortableGestureDetectorNativeTsx8.__initData = tmp28;
    const onTouchesCancelledResult = onTouchesCancelled(SortableGestureDetectorNativeTsx8);
    const Gesture2 = LegacyBaseButton.Gesture;
    const PanResult = Gesture2.Pan();
    const manualActivationResult = PanResult.manualActivation(true);
    let result1 = manualActivationResult.shouldCancelWhenOutside(false);
    if (null != simultaneousWith) {
      const result2 = onTouchesCancelledResult.simultaneousWithExternalGesture(tmp32);
      const result3 = result1.simultaneousWithExternalGesture(tmp32);
    }
    if (null != longPressGestureRef) {
      onTouchesCancelledResult.withRef(tmp35);
    }
    if (null != panGestureRef) {
      result1.withRef(tmp37);
    }
    const items10 = [closure_16, tmp15, sharedValue5];
    c0 = undefined;
    c1 = undefined;
    [tmp40, tmp41, tmp42] = items10;
    class SortableGestureDetectorNativeTsx9 {
      constructor(arg0) {
        first = arg0.changedTouches[0];
        tmp2 = 1 === arg0.numberOfTouches;
        if (tmp2) {
          tmp3 = null;
          tmp2 = null != first;
        }
        if (tmp2) {
          tmp4 = closure_0;
          flag = false;
          result = closure_0.set(false);
          tmp6 = closure_1;
          point = { x: null, y: null };
          ({ absoluteX: obj.x, absoluteY: obj.y } = first);
          result1 = closure_1.set(point);
        }
        return;
      }
    }
    const items11 = [tmp41, tmp42];
    SortableGestureDetectorNativeTsx9.__closure = items11;
    SortableGestureDetectorNativeTsx9.__workletHash = 1321395497299;
    SortableGestureDetectorNativeTsx9.__initData = tmp40;
    const items12 = [closure_17, tmp4, tmp15, sharedValue5, 10, c20, 0, , ];
    const onTouchesMove = result1.onTouchesDown(SortableGestureDetectorNativeTsx9).onTouchesMove;
    result1.onTouchesDown(SortableGestureDetectorNativeTsx9);
    items12[7] = _mod1712.scheduleOnRN;
    items12[8] = callback13;
    c0 = undefined;
    c1 = undefined;
    c2 = undefined;
    c3 = undefined;
    c4 = undefined;
    let c5;
    let c6;
    let c7;
    [tmp45, tmp46, tmp47, tmp48, tmp49, tmp50, tmp51, tmp52, tmp53] = items12;
    class SortableGestureDetectorNativeTsx10 {
      constructor(arg0, arg1) {
        first = arg0.changedTouches[0];
        tmp2 = closure_0;
        value = closure_0.get();
        if (null != first) {
          str = "cancel";
          if ("cancel" !== value.mode) {
            tmp5 = closure_1;
            if (closure_1.get()) {
              str2 = "pressed";
              if ("pressed" === value.mode) {
                diff = first.absoluteX - value.initialX;
                tmp10 = globalThis;
                _Math2 = Math;
                absolute = Math.abs(first.absoluteY - value.absoluteY);
                tmp12 = closure_4;
                if (tmp12) {
                  tmp13 = closure_5;
                  if (diff > closure_5) {
                    if (diff > absolute) {
                      obj1 = {};
                      tmp26 = obj1;
                      tmp27 = value;
                      set3 = tmp2.set;
                      merged = Object.assign(value);
                      str6 = "contextmenu";
                      obj1.mode = "contextmenu";
                      ({ absoluteX: obj3.absoluteX, absoluteY: obj3.absoluteY } = first);
                      set3Result = set3(obj1);
                      activateResult = arg1.activate();
                    }
                  }
                }
                if (absolute <= closure_5) {
                  if (diff <= closure_5) {
                    obj = {};
                    tmp14 = obj;
                    tmp15 = value;
                    set = tmp2.set;
                    merged1 = Object.assign(value);
                    str4 = "pan";
                    obj.mode = "pan";
                    result = set(obj);
                  }
                }
                obj4 = {};
                tmp18 = obj4;
                tmp19 = value;
                set2 = tmp2.set;
                merged2 = Object.assign(value);
                str5 = "drag";
                obj4.mode = "drag";
                ({ absoluteX: obj2.initialX, absoluteY: obj2.initialY, absoluteX: obj2.absoluteX, absoluteY: obj2.absoluteY } = first);
                set2Result = set2(obj4);
                activateResult1 = arg1.activate();
                tmp23 = closure_6;
                tmp24 = closure_7;
                tmp25 = closure_6(closure_7, first.absoluteX, first.absoluteY);
              } else {
                str3 = "pan";
              }
            } else {
              tmp6 = closure_2;
              point = closure_2.get();
              tmp7 = globalThis;
              _Math = Math;
              tmp8 = closure_3;
              if (Math.hypot(first.absoluteX - point.x, first.absoluteY - point.y) > closure_3) {
                failResult = arg1.fail();
              }
            }
          }
          return;
        }
        failResult1 = arg1.fail();
        return;
      }
    }
    const items13 = [tmp46, tmp47, tmp48, tmp49, tmp50, tmp51, tmp52, tmp53];
    SortableGestureDetectorNativeTsx10.__closure = items13;
    SortableGestureDetectorNativeTsx10.__workletHash = 3152986999336;
    SortableGestureDetectorNativeTsx10.__initData = tmp45;
    const items14 = [closure_18, tmp4, tmp5, rect, c7, , ];
    const onUpdate = onTouchesMove(SortableGestureDetectorNativeTsx10).onUpdate;
    onTouchesMove(SortableGestureDetectorNativeTsx10);
    items14[5] = _mod1712.scheduleOnRN;
    items14[6] = callback13;
    c0 = undefined;
    c1 = undefined;
    c2 = undefined;
    c3 = undefined;
    c4 = undefined;
    c5 = undefined;
    [tmp55, tmp56, tmp57, tmp58, tmp59, tmp60, tmp61] = items14;
    class SortableGestureDetectorNativeTsx11 {
      constructor(arg0) {
        ({ absoluteX, absoluteY } = arg0);
        obj = closure_0;
        if ("drag" === closure_0.get().mode) {
          if (absoluteX !== obj.get().absoluteX) {
            value = obj.get();
            initialY = value.initialY;
            tmp2 = closure_1;
            initialX = value.initialX;
            tmp3 = closure_2;
            tmp4 = closure_3;
            sum = closure_1.get().top + closure_2.top + closure_3;
            tmp7 = initialY < sum;
            diff = closure_1.get().bottom - closure_2.bottom - closure_3;
            if (tmp7) {
              tmp7 = absoluteY > initialY;
            }
            if (!tmp7) {
              tmp8 = initialY > diff && absoluteY < initialY;
              tmp7 = tmp8;
            }
            if (tmp7) {
              initialY = absoluteY;
            }
            obj1 = {};
            set = obj.set;
            tmp9 = obj1;
            merged = Object.assign(obj.get());
            obj1.absoluteX = absoluteX;
            obj1.absoluteY = absoluteY;
            obj1.initialY = initialY;
            obj1.initialX = initialX;
            result = set(obj1);
            tmp12 = closure_4;
            tmp13 = closure_5;
            tmp14 = closure_4(closure_5, absoluteX, absoluteY);
          }
        }
        return;
      }
    }
    const items15 = [tmp56, tmp57, tmp58, tmp59, tmp60, tmp61];
    SortableGestureDetectorNativeTsx11.__closure = items15;
    SortableGestureDetectorNativeTsx11.__workletHash = 12585541231574;
    SortableGestureDetectorNativeTsx11.__initData = tmp55;
    const items16 = [closure_19, tmp4, , ];
    const onEnd2 = onUpdate(SortableGestureDetectorNativeTsx11).onEnd;
    onUpdate(SortableGestureDetectorNativeTsx11);
    items16[2] = _mod1712.scheduleOnRN;
    items16[3] = callback12;
    c0 = undefined;
    c1 = undefined;
    c2 = undefined;
    [tmp63, tmp64, tmp65, tmp66] = items16;
    class SortableGestureDetectorNativeTsx12 {
      constructor() {
        if ("drag" === closure_0.get().mode) {
          tmp4 = closure_1;
          tmp5 = closure_2;
          str2 = "drop";
          tmp6 = closure_1(closure_2, "drop");
        } else {
          tmp = closure_1;
          tmp2 = closure_2;
          str = "cancel";
          tmp3 = closure_1(closure_2, "cancel");
        }
        return;
      }
    }
    const items17 = [tmp64, tmp65, tmp66];
    SortableGestureDetectorNativeTsx12.__closure = items17;
    SortableGestureDetectorNativeTsx12.__workletHash = 7298706257418;
    SortableGestureDetectorNativeTsx12.__initData = tmp63;
    const items18 = [closure_20, , ];
    const onTouchesCancelled2 = onEnd2(SortableGestureDetectorNativeTsx12).onTouchesCancelled;
    onEnd2(SortableGestureDetectorNativeTsx12);
    items18[1] = _mod1712.scheduleOnRN;
    items18[2] = callback12;
    c0 = undefined;
    c1 = undefined;
    [tmp68, tmp69, tmp70] = items18;
    class SortableGestureDetectorNativeTsx13 {
      constructor() {
        tmp = closure_0(closure_1, "cancel");
        return;
      }
    }
    const items19 = [tmp69, tmp70];
    SortableGestureDetectorNativeTsx13.__closure = items19;
    SortableGestureDetectorNativeTsx13.__workletHash = 6476182564490;
    SortableGestureDetectorNativeTsx13.__initData = tmp68;
    onTouchesCancelled2(SortableGestureDetectorNativeTsx13);
    const Gesture3 = LegacyBaseButton.Gesture;
    return Gesture3.Simultaneous(onTouchesCancelledResult, result1);
  }, items17);
  const memo1 = obj9.useMemo(() => ({ gap: num, gestureState: sharedValue, dragRegion: sharedValue9, dragSource: sharedValue6, dropTarget: sharedValue7, isScrolling: sharedValue8, scrollPosition: sharedValue1, handleGestureEndCleanup: callback11, registerItem: callback1, unregisterItem: callback2, moveItem: callback6 }), items18);
  let obj3 = { value: memo1, children: onDragEnd(GestureDetector, obj12) };
  const Provider = tmp(tmp2[4]).SortableListContext.Provider;
  obj12 = { gesture: memo, children: sharedValue(tmp38Result, obj15) };
  GestureDetector = tmp(tmp2[8]).GestureDetector;
  obj15 = { style: items19, collapsable: false, children: items20 };
  items19 = [{ position: "relative" }, style];
  items20 = [, ];
  tmp38Result = tmp38(tmp2[10]);
  items20[0] = children({ scrollerRef: animatedRef, onScroll: callback8 });
  const obj16 = { children: renderDragPreview(first) };
  const SortableDragPreview = tmp(tmp2[11]).SortableDragPreview;
  items20[1] = onDragEnd(SortableDragPreview, obj16);
  return onDragEnd(Provider, obj3);
}
