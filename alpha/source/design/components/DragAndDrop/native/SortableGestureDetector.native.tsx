// Module ID: 14805
// Function ID: 14806
// Name: SortableGestureDetector
// Dependencies: [32, 19, 21, 1658, 14799, 1711, 12865, 14806, 6991, 14807, 2]
// Exports: SortableGestureDetector

// Module 14805 (SortableGestureDetector)
import _mod1711 from "module_1711" /* 1711 */;
import LegacyBaseButton from "LegacyBaseButton" /* 6991 */;
import SortableHaptics from "SortableHaptics" /* 14806 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import size_mod from "module_2" /* 2 */;

let absolute, activateResult, activateResult1, failResult, first, initialX, map, nativeEvent, obj1, ref, set, set2, set2Result, set3, set4, str2, str3, str4, tmp14, tmp3, tmp4;

let hasOwnProperty;
let metroRequire;
({ jsx: hasOwnProperty, jsxs: metroRequire } = Fragment);
let c7 = 160;
let closure_8 = { code: "(function SortableGestureDetectorNativeTsx1(touch){let[measure,scrollerRef,dragRegion]=this.__closure;const layout=measure(scrollerRef);if(layout==null)return;const pageX=touch!=null?touch.absoluteX-touch.x:layout.pageX;const pageY=touch!=null?touch.absoluteY-touch.y:layout.pageY;dragRegion.set({top:pageY,bottom:pageY+layout.height,left:pageX,right:pageX+layout.width,height:layout.height,width:layout.width});})" };
let closure_9 = { code: "(function registerItem_SortableGestureDetectorNativeTsx2(id,layout,disabled,recyclerKey){let[panItems]=this.__closure;panItems.current.set(id,{layout:layout,disabled:disabled,recyclerKey:recyclerKey});})" };
let closure_10 = { code: "(function unregisterItem_SortableGestureDetectorNativeTsx3(id){let[panItems]=this.__closure;panItems.current.delete(id);})" };
let closure_11 = { code: "(function SortableGestureDetectorNativeTsx4(absoluteX,absoluteY){let[panItems,dragSource,scrollPosition,dragRegion]=this.__closure;var _dragSource$get$id,_dragSource$get,_dragSource$get$heigh,_dragSource$get2;const listHeightAdjustment=panItems.current.has((_dragSource$get$id=(_dragSource$get=dragSource.get())===null||_dragSource$get===void 0?void 0:_dragSource$get.id)!==null&&_dragSource$get$id!==void 0?_dragSource$get$id:'')?0:(_dragSource$get$heigh=(_dragSource$get2=dragSource.get())===null||_dragSource$get2===void 0?void 0:_dragSource$get2.height)!==null&&_dragSource$get$heigh!==void 0?_dragSource$get$heigh:0;const currentScrollPosition=scrollPosition.get();const top=absoluteY-dragRegion.get().top;const left=absoluteX-dragRegion.get().left;for(const[id,{layout:layout,disabled:disabled,recyclerKey:recyclerKey}]of panItems.current.entries()){if(layout.top<=top+currentScrollPosition+listHeightAdjustment&&layout.bottom>=top+currentScrollPosition+listHeightAdjustment&&layout.left<=left&&layout.right>=left){const overPercentageX=(left-layout.left)/layout.width;const overPercentageY=(top-(layout.top-currentScrollPosition))/layout.height;return{id:id,...layout,overPercentageX:overPercentageX,overPercentageY:overPercentageY,disabled:disabled,recyclerKey:recyclerKey};}}return null;})" };
let closure_12 = { code: "(function SortableGestureDetectorNativeTsx5({timeSincePreviousFrame:timeSincePreviousFrame}){let[gestureState,pushScrollAccumulatedTime,MS_PER_FRAME_60FPS,pushScroll,scrollTo,scrollerRef,roundToNearestPixel,scrollPosition]=this.__closure;if(timeSincePreviousFrame==null||timeSincePreviousFrame<=0||gestureState.get().mode!=='drag'){return;}pushScrollAccumulatedTime.set(pushScrollAccumulatedTime.get()+timeSincePreviousFrame);if(pushScrollAccumulatedTime.get()<MS_PER_FRAME_60FPS){return;}const scrollSpeed=1000*pushScroll.get();const timeInSeconds=pushScrollAccumulatedTime.get()/1000;pushScrollAccumulatedTime.set(0);scrollTo(scrollerRef,0,Math.max(roundToNearestPixel(scrollPosition.get()+timeInSeconds*scrollSpeed),0),false);})" };
let closure_13 = { code: "(function SortableGestureDetectorNativeTsx6(event,manager){let[updateDragRegion,gestureState,dragRegion,scheduleOnRN,handleTouchesDown]=this.__closure;var _touch$absoluteY;const touch=event.changedTouches[0];updateDragRegion(touch);const pointerY=(_touch$absoluteY=touch===null||touch===void 0?void 0:touch.absoluteY)!==null&&_touch$absoluteY!==void 0?_touch$absoluteY:0;if(touch==null||gestureState.get().mode==='cancel'||pointerY<dragRegion.get().top||pointerY>dragRegion.get().bottom){manager.fail();}else if(event.changedTouches.length===1){scheduleOnRN(handleTouchesDown,touch.absoluteX,touch.absoluteY);}})" };
let closure_14 = { code: "(function SortableGestureDetectorNativeTsx7(event,manager){let[gestureState]=this.__closure;if(gestureState.get().mode==='cancel'){manager.fail();}})" };
let closure_15 = { code: "(function SortableGestureDetectorNativeTsx8({absoluteX:absoluteX,absoluteY:absoluteY}){let[gestureState,scheduleOnRN,handleLongPress]=this.__closure;if(gestureState.get().mode!=='cancel'){scheduleOnRN(handleLongPress,absoluteX,absoluteY);}})" };
let closure_16 = { code: "(function SortableGestureDetectorNativeTsx9(){let[gestureState,scheduleOnRN,handleGestureEnd]=this.__closure;if(gestureState.get().mode==='cancel'||gestureState.get().mode==='pressed'){scheduleOnRN(handleGestureEnd,'cancel');}})" };
let closure_17 = { code: "(function SortableGestureDetectorNativeTsx10(){let[gestureState,scheduleOnRN,handleGestureEnd]=this.__closure;if(gestureState.get().mode==null||gestureState.get().mode==='cancel'){scheduleOnRN(handleGestureEnd,'cancel');}})" };
let closure_18 = { code: "(function SortableGestureDetectorNativeTsx11(event,manager){let[gestureState,hasContextMenu,PAN_MINIMUM_DISTANCE,scheduleOnRN,handleDrag]=this.__closure;const touch=event.changedTouches[0];const _gestureState=gestureState.get();if(touch==null||_gestureState.mode==='cancel'){manager.fail();return;}if(_gestureState.mode!=='pressed')return;const diffX=touch.absoluteX-_gestureState.initialX;const absDiffY=Math.abs(touch.absoluteY-_gestureState.absoluteY);if(hasContextMenu&&diffX>PAN_MINIMUM_DISTANCE&&diffX>absDiffY){gestureState.set({..._gestureState,mode:'contextmenu',absoluteX:touch.absoluteX,absoluteY:touch.absoluteY});manager.activate();}else if(absDiffY>PAN_MINIMUM_DISTANCE||diffX>PAN_MINIMUM_DISTANCE){gestureState.set({..._gestureState,mode:'drag',initialX:touch.absoluteX,initialY:touch.absoluteY,absoluteX:touch.absoluteX,absoluteY:touch.absoluteY});manager.activate();scheduleOnRN(handleDrag,touch.absoluteX,touch.absoluteY);}})" };
let closure_19 = { code: "(function SortableGestureDetectorNativeTsx12({absoluteX:absoluteX,absoluteY:absoluteY}){let[gestureState,dragRegion,listInsets,GESTURE_ACCELERATION_RANGE,scheduleOnRN,handleDrag]=this.__closure;if(gestureState.get().mode==='drag'){if(absoluteX!==gestureState.get().absoluteX||absoluteY!==gestureState.get().absoluteY){let{initialY:initialY,initialX:initialX}=gestureState.get();const minPushRange=dragRegion.get().top+listInsets.top+GESTURE_ACCELERATION_RANGE;const maxPushRange=dragRegion.get().bottom-listInsets.bottom-GESTURE_ACCELERATION_RANGE;if(initialY<minPushRange&&absoluteY>initialY){initialY=absoluteY;}else if(initialY>maxPushRange&&absoluteY<initialY){initialY=absoluteY;}gestureState.set({...gestureState.get(),absoluteX:absoluteX,absoluteY:absoluteY,initialY:initialY,initialX:initialX});scheduleOnRN(handleDrag,absoluteX,absoluteY);}}})" };
let closure_20 = { code: "(function SortableGestureDetectorNativeTsx13(){let[gestureState,scheduleOnRN,handleGestureEnd]=this.__closure;if(gestureState.get().mode==='drag'){scheduleOnRN(handleGestureEnd,'drop');}else{scheduleOnRN(handleGestureEnd,'cancel');}})" };
let closure_21 = { code: "(function SortableGestureDetectorNativeTsx14(){let[scheduleOnRN,handleGestureEnd]=this.__closure;scheduleOnRN(handleGestureEnd,'cancel');})" };
let size = size_mod;
let result = size.fileFinishedImporting("design/components/DragAndDrop/native/SortableGestureDetector.native.tsx");

export function SortableGestureDetector(simultaneousWith) {
  let _undefined;
  let c8;
  let children;
  let fastListRef;
  let items21;
  let listInsets;
  let renderDragPreview;
  let tmp10;
  let tmp19;
  let tmp20;
  let tmp21;
  let tmp22;
  let tmp25;
  let tmp26;
  let tmp27;
  let tmp28;
  let tmp29;
  let tmp30;
  let tmp31;
  let tmp32;
  let tmp33;
  let tmp36;
  let tmp37;
  let tmp38;
  let tmp39;
  let tmp40;
  let tmp41;
  let tmp42;
  let tmp43;
  let tmp44;
  simultaneousWith = simultaneousWith.simultaneousWith;
  ({ listInsets, fastListRef } = simultaneousWith);
  const onDragEnd = simultaneousWith.onDragEnd;
  c8 = undefined;
  let callback;
  let registerItem;
  let unregisterItem;
  let callback1;
  let frameCallback;
  let callback3;
  let callback4;
  let callback5;
  let callback6;
  let callback7;
  let tmp = simultaneousWith;
  const tmp2 = onDragEnd;
  ({ children, renderDragPreview } = simultaneousWith);
  let obj = simultaneousWith(onDragEnd[3]);
  const animatedRef = obj.useAnimatedRef();
  let obj2 = simultaneousWith(onDragEnd[3]);
  const sharedValue = obj2.useSharedValue(simultaneousWith(onDragEnd[4]).INITIAL_GESTURE_STATE);
  let obj4 = simultaneousWith(onDragEnd[3]);
  const sharedValue1 = obj4.useSharedValue(0);
  let obj5 = simultaneousWith(onDragEnd[3]);
  const sharedValue2 = obj5.useSharedValue(0);
  let obj6 = simultaneousWith(onDragEnd[3]);
  const sharedValue3 = obj6.useSharedValue(0);
  let obj7 = sharedValue;
  const useRef = sharedValue.useRef;
  map = new Map();
  useRef(map);
  let tmp9 = animatedRef(sharedValue.useState(null), 2);
  [tmp10, c8] = tmp9;
  let obj8 = simultaneousWith(onDragEnd[3]);
  const sharedValue4 = obj8.useSharedValue(null);
  const obj9 = simultaneousWith(onDragEnd[3]);
  const sharedValue5 = obj9.useSharedValue(null);
  const obj10 = simultaneousWith(onDragEnd[3]);
  const sharedValue6 = obj10.useSharedValue(null);
  const rect = { top: 0, bottom: 0 };
  let merged = Object.assign(listInsets);
  let c13 = false;
  let tmp15 = "drag" === sharedValue.get().mode;
  closure_14 = tmp15;
  const obj12 = simultaneousWith(onDragEnd[3]);
  const sharedValue7 = obj12.useSharedValue(false);
  ref = sharedValue.useRef(-1);
  const obj13 = simultaneousWith(onDragEnd[3]);
  const sharedValue8 = obj13.useSharedValue({ top: 0, bottom: 0, left: 0, right: 0, height: 0, width: 0 });
  let items = [fastListRef, tmp15];
  const effect = sharedValue.useEffect(() => {
    if (null != fastListRef) {
      const current = fastListRef.current;
      if (current != null) {
        current.setDisableRecycling(closure_14);
      }
    }
  }, items);
  let items1 = [c8, , , ];
  const useCallback = sharedValue.useCallback;
  items1[1] = simultaneousWith(onDragEnd[3]).measure;
  items1[2] = animatedRef;
  items1[3] = sharedValue8;
  let c0;
  let c1;
  let c2;
  [tmp19, tmp20, tmp21, tmp22] = items1;
  class SortableGestureDetectorNativeTsx1 {
    constructor(absoluteX) {
      size = _undefined(c1);
      if (null != size) {
        let pageX;
        let pageY;
        if (null != absoluteX) {
          pageX = absoluteX.absoluteX - absoluteX.x;
        } else {
          pageX = size.pageX;
        }
        if (null != absoluteX) {
          pageY = absoluteX.absoluteY - absoluteX.y;
        } else {
          pageY = size.pageY;
        }
        const size1 = { top: pageY, bottom: pageY + size.height, left: pageX, right: pageX + size.width, height: null, width: null };
        ({ height: obj.height, width: obj.width } = size);
        const result = _undefined2.set(size1);
      }
    }
  }
  let items2 = [tmp20, tmp21, tmp22];
  SortableGestureDetectorNativeTsx1.__closure = items2;
  SortableGestureDetectorNativeTsx1.__workletHash = 14483296439452;
  SortableGestureDetectorNativeTsx1.__initData = tmp19;
  let items3 = [sharedValue8, animatedRef];
  callback = useCallback(SortableGestureDetectorNativeTsx1, items3);
  const effect1 = obj7.useEffect(() => {
    const obj = _mod1711;
    obj.scheduleOnUI(callback);
  });
  let items4 = [sharedValue4, ref];
  [tmp25, tmp26] = items4;
  registerItem = function registerItem(arg0, layout, disabled, recyclerKey) {
    const current = _undefined.current;
    const obj = { layout, disabled, recyclerKey };
    const result = current.set(arg0, obj);
  };
  let items5 = [tmp26];
  registerItem.__closure = items5;
  registerItem.__workletHash = 9545515542400;
  registerItem.__initData = tmp25;
  let items6 = [sharedValue5, ref];
  [tmp27, tmp28] = items6;
  unregisterItem = function unregisterItem(arg0) {
    const current = _undefined.current;
    current.delete(arg0);
  };
  let items7 = [tmp28];
  unregisterItem.__closure = items7;
  unregisterItem.__workletHash = 14005351669045;
  unregisterItem.__initData = tmp27;
  let items8 = [sharedValue6, ref, sharedValue4, sharedValue1, sharedValue8];
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  let c3;
  [tmp29, tmp30, tmp31, tmp32, tmp33] = items8;
  class SortableGestureDetectorNativeTsx4 {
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
      let num = 0;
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
      const diff = arg1 - _undefined4.get().top;
      const diff1 = arg0 - _undefined4.get().left;
      const current2 = tmp.current;
      const entries = current2.entries();
      const obj2 = entries[Symbol.iterator]();
      while (obj2 !== undefined) {
        let tmp10 = animatedRef(tmp8, 2);
        let layout = tmp10[1].layout;
        size = layout;
        if (layout.top <= diff + value4 + num) {
          if (size.bottom >= diff + value4 + num) {
            if (size.left <= diff1) {
              if (size.right >= diff1) {
                let obj3 = { id: tmp11, overPercentageX: result, overPercentageY: result1, disabled: tmp12, recyclerKey: tmp13 };
                result = (diff1 - size.left) / size.width;
                result1 = (diff - (size.top - value4)) / size.height;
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
  let items9 = [tmp30, tmp31, tmp32, tmp33];
  SortableGestureDetectorNativeTsx4.__closure = items9;
  SortableGestureDetectorNativeTsx4.__workletHash = 5777862941261;
  SortableGestureDetectorNativeTsx4.__initData = tmp29;
  let items10 = [sharedValue8, sharedValue4, sharedValue1];
  callback1 = obj7.useCallback(SortableGestureDetectorNativeTsx4, items10);
  let items11 = [rect, sharedValue, sharedValue3, 16.666666666666668, sharedValue2, , , , ];
  const useFrameCallback = tmp(tmp2[3]).useFrameCallback;
  items11[5] = tmp(tmp2[3]).scrollTo;
  items11[6] = animatedRef;
  items11[7] = fastListRef(tmp2[6]);
  items11[8] = sharedValue1;
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  let c4;
  let c5;
  let c6;
  let c7;
  [tmp36, tmp37, tmp38, tmp39, tmp40, tmp41, tmp42, tmp43, tmp44] = items11;
  class SortableGestureDetectorNativeTsx5 {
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
  let items12 = [tmp37, tmp38, tmp39, tmp40, tmp41, tmp42, tmp43, tmp44];
  SortableGestureDetectorNativeTsx5.__closure = items12;
  SortableGestureDetectorNativeTsx5.__workletHash = 3244843828194;
  SortableGestureDetectorNativeTsx5.__initData = tmp36;
  frameCallback = useFrameCallback(SortableGestureDetectorNativeTsx5, false);
  let items13 = [sharedValue1, sharedValue7];
  let items14 = [sharedValue, callback1];
  const callback2 = obj7.useCallback((nativeEvent) => {
    let contentSize;
    let layoutMeasurement;
    if (null != nativeEvent.nativeEvent) {
      nativeEvent = nativeEvent.nativeEvent;
      const contentOffset = nativeEvent.contentOffset;
      ({ layoutMeasurement, contentSize } = nativeEvent);
      const obj = sharedValue1;
      if (sharedValue1.get() !== contentOffset.y) {
        let result = obj.set(contentOffset.y);
        const tmp = contentOffset.y < 50 || layoutMeasurement.height + contentOffset.y + 50 >= contentSize.height;
        if (!tmp) {
          const result1 = sharedValue7.set(true);
          const _clearTimeout = clearTimeout;
          clearTimeout(ref.current);
          const _setTimeout = setTimeout;
          ref.current = setTimeout(() => {
            const result = sharedValue7.set(false);
          }, 1000);
        }
      }
    }
  }, items13);
  callback3 = obj7.useCallback((arg0, arg1) => {
    const tmp = callback1(arg0, arg1);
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
  }, items14);
  let items15 = [sharedValue, sharedValue4, sharedValue5, sharedValue6, sharedValue1, callback1];
  callback4 = obj7.useCallback((initialX, initialY) => {
    const tmp = callback1(initialX, initialY);
    if (null != tmp) {
      const obj2 = { mode: "pressed", initialY, initialX, absoluteY: initialY, absoluteX: initialX };
      const result = sharedValue.set(obj2);
      _undefined(tmp.id);
      const result1 = sharedValue4.set(tmp);
      const result2 = sharedValue5.set(null);
      if (!tmp.disabled) {
        const obj3 = { state: "self", pageY: tmp.top - sharedValue1.get() };
        set2 = sharedValue6.set;
        const merged = Object.assign(tmp);
        set2(obj3);
      }
      const obj4 = SortableHaptics;
      obj4.longPressHaptic();
    } else {
      const obj = { mode: null };
      set = sharedValue.set;
      const merged1 = Object.assign(sharedValue.get());
      const result3 = set(obj);
    }
  }, items15);
  let items16 = [sharedValue4, sharedValue6];
  callback5 = obj7.useCallback(() => {
    _undefined(null);
    const result = sharedValue6.set(null);
    const result1 = sharedValue4.set(null);
  }, items16);
  let items17 = [sharedValue2, sharedValue3, frameCallback, sharedValue, sharedValue4, sharedValue5, sharedValue6, onDragEnd, callback5];
  callback6 = obj7.useCallback((arg0) => {
    let id1;
    let id3;
    let state2;
    const result = sharedValue2.set(0);
    const result1 = sharedValue3.set(0);
    const obj = frameCallback;
    if (frameCallback.isActive) {
      obj.setActive(false);
    }
    if ("cancel" === arg0) {
      if (onDragEnd != null) {
        const value = sharedValue4.get();
        let id;
        if (value != null) {
          id = value.id;
        }
        const obj2 = { canceled: true, id, targetId: id1, targetPosition: "self" };
        const value8 = sharedValue5.get();
        id1 = undefined;
        if (value8 != null) {
          id1 = value8.id;
        }
        tmp4(obj2);
      }
      callback5();
    }
    if ("drop" === arg0) {
      const obj3 = sharedValue4;
      if (null != sharedValue4.get()) {
        if (null != sharedValue5.get()) {
          const value9 = obj4.get();
          let state;
          if (value9 != null) {
            state = value9.state;
          }
          if ("self" !== state) {
            const value10 = obj4.get();
            let state1;
            if (value10 != null) {
              state1 = value10.state;
            }
            if ("disabled" !== state1) {
              if (onDragEnd != null) {
                const value11 = obj3.get();
                let id2;
                if (value11 != null) {
                  id2 = value11.id;
                }
                const obj5 = { canceled: false, id: id2, targetId: id3, targetPosition: state2 };
                const value12 = sharedValue6.get();
                id3 = undefined;
                const obj6 = sharedValue6;
                if (value12 != null) {
                  id3 = value12.id;
                }
                const value13 = obj6.get();
                state2 = undefined;
                if (value13 != null) {
                  state2 = value13.state;
                }
                tmp21(obj5);
              }
              const obj7 = SortableHaptics;
              obj7.dragAndDropHaptic("end");
            }
            const result2 = sharedValue5.set(null);
            const value14 = sharedValue.get();
            const tmp35 = sharedValue;
            if (null != value14.mode) {
              const obj8 = { mode: null };
              set = tmp35.set;
              const merged = Object.assign(value14);
              const result3 = set(obj8);
            }
          }
        }
      }
    }
    callback5();
  }, items17);
  const items18 = [sharedValue7, sharedValue1, sharedValue8, sharedValue4, sharedValue5, sharedValue6, sharedValue, sharedValue2, sharedValue3, frameCallback, callback1, , ];
  ({ top: arr19[11], bottom: arr19[12] } = rect);
  callback7 = obj7.useCallback((arg0, arg1) => {
    const obj = sharedValue4;
    if (null != sharedValue4.get()) {
      let num2;
      const value = sharedValue.get();
      const sum = sharedValue8.get().top + rect.top + c7;
      const diff = sharedValue8.get().bottom - rect.bottom - c7;
      if (arg1 < sum) {
        const _Math4 = Math;
        const _Math5 = Math;
        const _Math6 = Math;
        num2 = -1 * Math.max(Math.min(Math.min(value.initialY, sum) - arg1, tmp51) / tmp51, 0);
      } else {
        num2 = 0;
        if (arg1 > diff) {
          const _Math = Math;
          const _Math2 = Math;
          const _Math3 = Math;
          num2 = Math.max(Math.min(arg1 - Math.max(value.initialY, diff), tmp51) / tmp51, 0);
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
        const tmp13 = callback1(arg0, arg1);
        if (null != tmp13) {
          if (!tmp13.disabled) {
            if (!sharedValue7.get()) {
              const value4 = obj.get();
              let id;
              if (value4 != null) {
                id = value4.id;
              }
              if (id === tmp13.id) {
                const obj4 = { state: "self", pageY: tmp13.top - sharedValue1.get() };
                set3 = sharedValue5.set;
                const merged = Object.assign(tmp13);
                set3(obj4);
                const obj5 = { state: "self", pageY: tmp13.top - sharedValue1.get() };
                set4 = sharedValue6.set;
                const merged1 = Object.assign(tmp13);
                set4(obj5);
              } else {
                let str = "after";
                if (tmp13.overPercentageY < 0.5) {
                  str = "before";
                }
                const value5 = sharedValue5.get();
                let id1;
                if (value5 != null) {
                  id1 = value5.id;
                }
                let tmp19 = id1 === tmp13.id;
                if (tmp19) {
                  const value6 = obj3.get();
                  let state;
                  if (value6 != null) {
                    state = value6.state;
                  }
                  tmp19 = state === str;
                }
                if (!tmp19) {
                  const obj7 = { state: str, pageY: tmp13.top - sharedValue1.get() };
                  set = sharedValue5.set;
                  const merged2 = Object.assign(tmp13);
                  const result2 = set(obj7);
                  const obj8 = { state: str, pageY: tmp13.top - sharedValue1.get() };
                  set2 = sharedValue6.set;
                  const merged3 = Object.assign(tmp13);
                  set2(obj8);
                  const obj6 = SortableHaptics;
                  obj6.dragAndDropHaptic("move");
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
  }, items18);
  const items19 = [sharedValue, sharedValue8, animatedRef, simultaneousWith, false, , , , , , , ];
  ({ top: arr20[5], bottom: arr20[6] } = rect);
  items19[7] = callback;
  items19[8] = callback3;
  items19[9] = callback4;
  items19[10] = callback6;
  items19[11] = callback7;
  const items20 = [sharedValue, sharedValue8, sharedValue4, sharedValue5, sharedValue6, sharedValue7, sharedValue1, callback5];
  const memo = obj7.useMemo(() => {
    let tmp10;
    let tmp11;
    let tmp12;
    let tmp13;
    let tmp15;
    let tmp16;
    let tmp17;
    let tmp18;
    let tmp21;
    let tmp22;
    let tmp23;
    let tmp24;
    let tmp26;
    let tmp27;
    let tmp28;
    let tmp29;
    let tmp37;
    let tmp38;
    let tmp39;
    let tmp40;
    let tmp41;
    let tmp42;
    let tmp44;
    let tmp45;
    let tmp46;
    let tmp47;
    let tmp48;
    let tmp49;
    let tmp50;
    let tmp52;
    let tmp53;
    let tmp54;
    let tmp55;
    let tmp57;
    let tmp58;
    let tmp59;
    let tmp6;
    let tmp7;
    let tmp8;
    let tmp9;
    let tmp = require;
    const Gesture = LegacyBaseButton.Gesture;
    const LongPressResult = Gesture.LongPress();
    let result = LongPressResult.shouldCancelWhenOutside(false);
    const items = [closure_13, callback, , , , ];
    items[2] = sharedValue;
    items[3] = sharedValue8;
    const onTouchesDown = result.onTouchesDown;
    items[4] = _mod1711.scheduleOnRN;
    items[5] = callback3;
    let c0;
    let c1;
    let c2;
    let c3;
    let c4;
    [tmp6, tmp7, tmp8, tmp9, tmp10, tmp11] = items;
    const tmp5 = sharedValue8;
    class SortableGestureDetectorNativeTsx6 {
      constructor(arg0, arg1) {
        first = arg0.changedTouches[0];
        tmp2 = closure_0(first);
        num = undefined;
        if (first != null) {
          num = first.absoluteY;
        }
        if (num == null) {
          num = 0;
        }
        if (null != first) {
          tmp3 = closure_1;
          str = "cancel";
          if ("cancel" !== closure_1.get().mode) {
            obj = closure_2;
            if (num >= closure_2.get().top) {
              if (num <= obj.get().bottom) {
                num2 = 1;
                if (1 === arg0.changedTouches.length) {
                  tmp4 = closure_3;
                  tmp5 = closure_4;
                  tmp6 = closure_3(closure_4, first.absoluteX, first.absoluteY);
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
    SortableGestureDetectorNativeTsx6.__closure = items1;
    SortableGestureDetectorNativeTsx6.__workletHash = 15706167839212;
    SortableGestureDetectorNativeTsx6.__initData = tmp6;
    const items2 = [closure_14, tmp4];
    c0 = undefined;
    [tmp12, tmp13] = items2;
    const onTouchesDownResult = onTouchesDown(SortableGestureDetectorNativeTsx6);
    class SortableGestureDetectorNativeTsx7 {
      constructor(arg0, arg1) {
        if ("cancel" === closure_0.get().mode) {
          tmp = arg1;
          failResult = arg1.fail();
        }
        return;
      }
    }
    const items3 = [tmp13];
    SortableGestureDetectorNativeTsx7.__closure = items3;
    SortableGestureDetectorNativeTsx7.__workletHash = 8709142786002;
    SortableGestureDetectorNativeTsx7.__initData = tmp12;
    const items4 = [closure_15, tmp4, , ];
    const onStart = onTouchesDownResult.onTouchesMove(SortableGestureDetectorNativeTsx7).onStart;
    onTouchesDownResult.onTouchesMove(SortableGestureDetectorNativeTsx7);
    items4[2] = _mod1711.scheduleOnRN;
    items4[3] = callback4;
    c0 = undefined;
    c1 = undefined;
    c2 = undefined;
    [tmp15, tmp16, tmp17, tmp18] = items4;
    class SortableGestureDetectorNativeTsx8 {
      constructor(arg0) {
        ({ absoluteX, absoluteY } = arg0);
        if ("cancel" !== closure_0.get().mode) {
          tmp = closure_1;
          tmp2 = closure_2;
          tmp3 = closure_1(closure_2, absoluteX, absoluteY);
        }
        return;
      }
    }
    const items5 = [tmp16, tmp17, tmp18];
    SortableGestureDetectorNativeTsx8.__closure = items5;
    SortableGestureDetectorNativeTsx8.__workletHash = 2243613451686;
    SortableGestureDetectorNativeTsx8.__initData = tmp15;
    const items6 = [closure_16, tmp4, , ];
    const onEnd = onStart(SortableGestureDetectorNativeTsx8).onEnd;
    onStart(SortableGestureDetectorNativeTsx8);
    items6[2] = _mod1711.scheduleOnRN;
    items6[3] = callback6;
    c0 = undefined;
    c1 = undefined;
    c2 = undefined;
    [tmp21, tmp22, tmp23, tmp24] = items6;
    class SortableGestureDetectorNativeTsx9 {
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
    const items7 = [tmp22, tmp23, tmp24];
    SortableGestureDetectorNativeTsx9.__closure = items7;
    SortableGestureDetectorNativeTsx9.__workletHash = 17547561387269;
    SortableGestureDetectorNativeTsx9.__initData = tmp21;
    const items8 = [closure_17, tmp4, , ];
    const onTouchesCancelled = onEnd(SortableGestureDetectorNativeTsx9).onTouchesCancelled;
    onEnd(SortableGestureDetectorNativeTsx9);
    items8[2] = _mod1711.scheduleOnRN;
    items8[3] = callback6;
    c0 = undefined;
    c1 = undefined;
    c2 = undefined;
    [tmp26, tmp27, tmp28, tmp29] = items8;
    class SortableGestureDetectorNativeTsx10 {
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
    const items9 = [tmp27, tmp28, tmp29];
    SortableGestureDetectorNativeTsx10.__closure = items9;
    SortableGestureDetectorNativeTsx10.__workletHash = 1784417729117;
    SortableGestureDetectorNativeTsx10.__initData = tmp26;
    const onTouchesCancelledResult = onTouchesCancelled(SortableGestureDetectorNativeTsx10);
    const Gesture2 = LegacyBaseButton.Gesture;
    const PanResult = Gesture2.Pan();
    const manualActivationResult = PanResult.manualActivation(true);
    const result1 = manualActivationResult.shouldCancelWhenOutside(false);
    if (null != simultaneousWith) {
      const result2 = result1.simultaneousWithExternalGesture(animatedRef, tmp31);
    } else {
      const result3 = result1.simultaneousWithExternalGesture(animatedRef);
    }
    const items10 = [closure_18, tmp4, c13, 10, , ];
    const onTouchesMove = result1.onTouchesMove;
    items10[4] = _mod1711.scheduleOnRN;
    items10[5] = callback7;
    c0 = undefined;
    c1 = undefined;
    c2 = undefined;
    c3 = undefined;
    c4 = undefined;
    [tmp37, tmp38, tmp39, tmp40, tmp41, tmp42] = items10;
    class SortableGestureDetectorNativeTsx11 {
      constructor(arg0, arg1) {
        first = arg0.changedTouches[0];
        tmp2 = closure_0;
        value = closure_0.get();
        if (null != first) {
          str = "cancel";
          if ("cancel" !== value.mode) {
            str2 = "pressed";
            if ("pressed" === value.mode) {
              diff = first.absoluteX - value.initialX;
              tmp21 = globalThis;
              _Math = Math;
              absolute = Math.abs(first.absoluteY - value.absoluteY);
              tmp23 = closure_1;
              if (tmp23) {
                tmp5 = closure_2;
                if (diff > closure_2) {
                  if (diff > absolute) {
                    obj1 = {};
                    tmp15 = obj1;
                    tmp16 = value;
                    set2 = tmp2.set;
                    merged = Object.assign(value);
                    str4 = "contextmenu";
                    obj1.mode = "contextmenu";
                    ({ absoluteX: obj2.absoluteX, absoluteY: obj2.absoluteY } = first);
                    set2Result = set2(obj1);
                    activateResult = arg1.activate();
                  }
                }
              }
              tmp6 = absolute > closure_2 || diff > closure_2;
              if (tmp6) {
                obj = {};
                tmp7 = obj;
                tmp8 = value;
                set = tmp2.set;
                merged1 = Object.assign(value);
                str3 = "drag";
                obj.mode = "drag";
                ({ absoluteX: obj.initialX, absoluteY: obj.initialY, absoluteX: obj.absoluteX, absoluteY: obj.absoluteY } = first);
                result = set(obj);
                activateResult1 = arg1.activate();
                tmp12 = closure_3;
                tmp13 = closure_4;
                tmp14 = closure_3(closure_4, first.absoluteX, first.absoluteY);
              }
            }
          }
          return;
        }
        failResult = arg1.fail();
        return;
      }
    }
    const items11 = [tmp38, tmp39, tmp40, tmp41, tmp42];
    SortableGestureDetectorNativeTsx11.__closure = items11;
    SortableGestureDetectorNativeTsx11.__workletHash = 12782722641674;
    SortableGestureDetectorNativeTsx11.__initData = tmp37;
    const items12 = [closure_19, tmp4, tmp5, rect, c7, , ];
    const onUpdate = onTouchesMove(SortableGestureDetectorNativeTsx11).onUpdate;
    onTouchesMove(SortableGestureDetectorNativeTsx11);
    items12[5] = _mod1711.scheduleOnRN;
    items12[6] = callback7;
    c0 = undefined;
    c1 = undefined;
    c2 = undefined;
    c3 = undefined;
    c4 = undefined;
    let c5;
    [tmp44, tmp45, tmp46, tmp47, tmp48, tmp49, tmp50] = items12;
    class SortableGestureDetectorNativeTsx12 {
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
    const items13 = [tmp45, tmp46, tmp47, tmp48, tmp49, tmp50];
    SortableGestureDetectorNativeTsx12.__closure = items13;
    SortableGestureDetectorNativeTsx12.__workletHash = 11381897992437;
    SortableGestureDetectorNativeTsx12.__initData = tmp44;
    const items14 = [closure_20, tmp4, , ];
    const onEnd2 = onUpdate(SortableGestureDetectorNativeTsx12).onEnd;
    onUpdate(SortableGestureDetectorNativeTsx12);
    items14[2] = _mod1711.scheduleOnRN;
    items14[3] = callback6;
    c0 = undefined;
    c1 = undefined;
    c2 = undefined;
    [tmp52, tmp53, tmp54, tmp55] = items14;
    class SortableGestureDetectorNativeTsx13 {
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
    const items15 = [tmp53, tmp54, tmp55];
    SortableGestureDetectorNativeTsx13.__closure = items15;
    SortableGestureDetectorNativeTsx13.__workletHash = 10795125621483;
    SortableGestureDetectorNativeTsx13.__initData = tmp52;
    const items16 = [closure_21, , ];
    const onTouchesCancelled2 = onEnd2(SortableGestureDetectorNativeTsx13).onTouchesCancelled;
    onEnd2(SortableGestureDetectorNativeTsx13);
    items16[1] = _mod1711.scheduleOnRN;
    items16[2] = callback6;
    c0 = undefined;
    c1 = undefined;
    [tmp57, tmp58, tmp59] = items16;
    class SortableGestureDetectorNativeTsx14 {
      constructor() {
        tmp = closure_0(closure_1, "cancel");
        return;
      }
    }
    const items17 = [tmp58, tmp59];
    SortableGestureDetectorNativeTsx14.__closure = items17;
    SortableGestureDetectorNativeTsx14.__workletHash = 11715566646573;
    SortableGestureDetectorNativeTsx14.__initData = tmp57;
    onTouchesCancelled2(SortableGestureDetectorNativeTsx14);
    const Gesture3 = LegacyBaseButton.Gesture;
    return Gesture3.Simultaneous(onTouchesCancelledResult, result1);
  }, items19);
  const memo1 = obj7.useMemo(() => ({ gestureState: sharedValue, dragRegion: sharedValue8, dragSource: sharedValue4, dropTarget: sharedValue5, dropPosition: sharedValue6, isScrolling: sharedValue7, scrollPosition: sharedValue1, handleGestureEndCleanup: callback5, registerItem, unregisterItem }), items20);
  let obj3 = { value: memo1, children: items21 };
  const Provider = tmp(tmp2[4]).SortableListContext.Provider;
  const obj11 = { gesture: memo, children: children({ scrollerRef: animatedRef, onScroll: callback2 }) };
  const GestureDetector = tmp(tmp2[8]).GestureDetector;
  items21 = [sharedValue1(GestureDetector, obj11), ];
  const obj14 = { children: renderDragPreview(tmp10) };
  const SortableDragPreview = tmp(tmp2[9]).SortableDragPreview;
  items21[1] = sharedValue1(SortableDragPreview, obj14);
  return sharedValue2(Provider, obj3);
}
