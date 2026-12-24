// Module ID: 15434
// Function ID: 15435
// Name: useReorderableItem
// Dependencies: [19, 1662, 15431, 1715, 5836, 5951, 6861, 15435, 7189, 1114, 5407, 2]
// Exports: default

// Module 15434 (useReorderableItem)
import _mod1662 from "module_1662" /* 1662 */;
import _mod1715 from "module_1715" /* 1715 */;
import HapticUtils from "HapticUtils" /* 5836 */;
import timing_timing from "timing/timing" /* 5951 */;
import timingPresets from "timingPresets" /* 6861 */;
import ReorderUtils from "ReorderUtils" /* 15431 */;
import useReorderAutoScroll from "useReorderAutoScroll" /* 15435 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

let set, set2, set3;

let closure_3 = { x: 0, y: 0 };
let closure_4 = { code: "(function useReorderableItemTsx1(){let[orderShared,id,moveItem,getSlotForPosition,positionX,positionY,scheduleOnRN,triggerHapticFeedback,HapticFeedbackTypes]=this.__closure;const order=orderShared.get();const from=order.indexOf(id);if(from<0){return;}const next=moveItem(order,from,getSlotForPosition(positionX.get(),positionY.get(),order,from));if(next!==order){orderShared.set(next);scheduleOnRN(triggerHapticFeedback,HapticFeedbackTypes.DRAG_AND_DROP_MOVE);}})" };
let closure_5 = { code: "(function useReorderableItemTsx2(){let[scrollOffset]=this.__closure;return scrollOffset.get();})" };
let closure_6 = { code: "(function useReorderableItemTsx3(offset,previousOffset){let[isDragging,positionY,reslot]=this.__closure;if(previousOffset==null||!isDragging.get()){return;}positionY.set(positionY.get()+(offset-previousOffset));reslot();})" };
let closure_7 = { code: "(function useReorderableItemTsx4(){let[isDropping,isDragging,orderShared,id,getOffsetForSlot,axes,positionX,positionY]=this.__closure;if(!isDropping.get()||isDragging.get()){return false;}const order=orderShared.get();const slot=order.indexOf(id);if(slot<0){return true;}const target=getOffsetForSlot(slot,order);return(axes!=='xy'||positionX.get()===target.x)&&positionY.get()===target.y;})" };
let closure_8 = { code: "(function useReorderableItemTsx5(hasSettled){let[isDropping]=this.__closure;if(hasSettled){isDropping.set(false);}})" };
let closure_9 = { code: "(function handleStart_useReorderableItemTsx6(source){let[isAnyDragActive,isDragging,activeGesture,dragStartIndex,orderShared,id,dragOrigin,positionX,positionY,measure,scrollRef,dragViewport,liftScale,scale,withTiming,timingStandard,scheduleOnRN,triggerHapticFeedback,HapticFeedbackTypes]=this.__closure;if(isAnyDragActive.get()){return;}isAnyDragActive.set(true);isDragging.set(true);activeGesture.set(source);dragStartIndex.set(orderShared.get().indexOf(id));dragOrigin.set({x:positionX.get(),y:positionY.get()});const viewport=measure(scrollRef);dragViewport.set(viewport==null?null:{pageY:viewport.pageY,height:viewport.height});if(liftScale!=null){scale.set(withTiming(liftScale,timingStandard));}scheduleOnRN(triggerHapticFeedback,HapticFeedbackTypes.DRAG_AND_DROP_START);})" };
let closure_10 = { code: "(function handleChange_useReorderableItemTsx7(source,event){let[activeGesture,axes,positionX,positionY,reslot,autoScrollSpeed,getAutoScrollSpeed,dragViewport]=this.__closure;if(activeGesture.get()!==source){return;}if(axes==='xy'){positionX.set(positionX.get()+event.changeX);}positionY.set(positionY.get()+event.changeY);reslot();autoScrollSpeed.set(getAutoScrollSpeed(event.absoluteY,dragViewport.get()));})" };
let closure_11 = { code: "(function handleFinalize_useReorderableItemTsx8(source,success){let[activeGesture,autoScrollSpeed,dragViewport,dragStartIndex,orderShared,id,moveItem,getOffsetForSlot,isDropping,axes,positionX,withTiming,timingStandard,positionY,liftScale,scale,isDragging,isAnyDragActive,scheduleOnRN,triggerHapticFeedback,HapticFeedbackTypes,onCommitOrder,onMove]=this.__closure;if(activeGesture.get()!==source){return;}activeGesture.set(null);autoScrollSpeed.set(0);dragViewport.set(null);const from=dragStartIndex.get();let order=orderShared.get();let slot=order.indexOf(id);if(!success&&slot>=0&&from>=0&&slot!==from){order=moveItem(order,slot,from);orderShared.set(order);slot=from;}if(slot>=0){const target=getOffsetForSlot(slot,order);isDropping.set(true);if(axes==='xy'){positionX.set(withTiming(target.x,timingStandard));}positionY.set(withTiming(target.y,timingStandard));}if(liftScale!=null){scale.set(withTiming(1,timingStandard));}isDragging.set(false);isAnyDragActive.set(false);scheduleOnRN(triggerHapticFeedback,HapticFeedbackTypes.DRAG_AND_DROP_END);if(!success||slot<0||slot===from){return;}if(onCommitOrder!=null){scheduleOnRN(onCommitOrder,order,{id:id,fromIndex:from,toIndex:slot});}else if(onMove!=null&&from>=0){scheduleOnRN(onMove,from,slot);}})" };
let closure_12 = { code: "(function useReorderableItemTsx9(_event,manager){manager.activate();})" };
let closure_13 = { code: "(function useReorderableItemTsx10(){let[handleStart]=this.__closure;handleStart('handle');})" };
let closure_14 = { code: "(function useReorderableItemTsx11(event){let[handleChange]=this.__closure;handleChange('handle',event);})" };
let closure_15 = { code: "(function useReorderableItemTsx12(_event,success){let[handleFinalize]=this.__closure;handleFinalize('handle',success);})" };
let closure_16 = { code: "(function useReorderableItemTsx13(){let[handleStart]=this.__closure;handleStart('hold');})" };
let closure_17 = { code: "(function useReorderableItemTsx14(event){let[handleChange]=this.__closure;handleChange('hold',event);})" };
let closure_18 = { code: "(function useReorderableItemTsx15(_event,success){let[handleFinalize]=this.__closure;handleFinalize('hold',success);})" };
let result = size.fileFinishedImporting("modules/user_profile/native/useReorderableItem.tsx");

export default function useReorderableItem(id) {
  let axes;
  let getSlotForPosition;
  let handleGesture;
  let holdGesture;
  let index;
  let intl;
  let intl2;
  let onCommitOrder;
  let orderShared;
  let tmp12;
  let tmp13;
  let tmp14;
  let tmp15;
  let tmp16;
  let tmp17;
  let tmp18;
  let tmp19;
  let tmp20;
  let tmp21;
  let tmp23;
  let tmp24;
  let tmp25;
  let tmp26;
  let tmp27;
  let tmp28;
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
  let tmp40;
  id = id.id;
  ({ index, axes } = id);
  const liftScale = id.liftScale;
  let initialOffset = id.initialOffset;
  const count = id.count;
  if (initialOffset === undefined) {
    initialOffset = orderShared;
  }
  orderShared = id.orderShared;
  const isAnyDragActive = id.isAnyDragActive;
  const scrollRef = id.scrollRef;
  const autoScrollSpeed = id.autoScrollSpeed;
  const getOffsetForSlot = id.getOffsetForSlot;
  ({ getSlotForPosition, getMovedAnnouncement: closure_8, onCommitOrder } = id);
  const onMove = id.onMove;
  let tmp = id;
  let tmp2 = axes;
  const scrollOffset = id.scrollOffset;
  let obj = id(axes[1]);
  const sharedValue = obj.useSharedValue(false);
  let obj2 = id(axes[1]);
  const sharedValue1 = obj2.useSharedValue(false);
  let obj3 = id(axes[1]);
  const sharedValue2 = obj3.useSharedValue(null);
  closure_14 = liftScale.useRef(undefined);
  const obj5 = id(axes[1]);
  const sharedValue3 = obj5.useSharedValue(null);
  const obj6 = id(axes[1]);
  const sharedValue4 = obj6.useSharedValue(index);
  const obj7 = id(axes[1]);
  const sharedValue5 = obj7.useSharedValue(initialOffset.x);
  const obj8 = id(axes[1]);
  const sharedValue6 = obj8.useSharedValue(initialOffset.y);
  const obj9 = id(axes[1]);
  const sharedValue7 = obj9.useSharedValue(initialOffset);
  const obj10 = id(axes[1]);
  const sharedValue8 = obj10.useSharedValue(1);
  let items = [isAnyDragActive, orderShared, id, , , , , , , ];
  const useCallback = liftScale.useCallback;
  items[3] = id(axes[2]).moveItem;
  items[4] = getSlotForPosition;
  items[5] = sharedValue5;
  items[6] = sharedValue6;
  items[7] = id(axes[3]).scheduleOnRN;
  items[8] = id(axes[4]).triggerHapticFeedback;
  items[9] = id(axes[4]).HapticFeedbackTypes;
  let c8;
  [tmp12, tmp13, tmp14, tmp15, tmp16, tmp17, tmp18, tmp19, tmp20, tmp21] = items;
  function useReorderableItemTsx1() {
    const value = _undefined.get();
    const index = value.indexOf(c1);
    const obj = _undefined;
    if (index >= 0) {
      const value2 = _undefined4.get();
      const tmp9 = _undefined2(value, index, _undefined3(value2, _undefined5.get(), value, index));
      if (tmp9 !== value) {
        const result = obj.set(tmp9);
        _undefined6(c7, _undefined7.DRAG_AND_DROP_MOVE);
      }
    }
  }
  let items1 = [tmp13, tmp14, tmp15, tmp16, tmp17, tmp18, tmp19, tmp20, tmp21];
  useReorderableItemTsx1.__closure = items1;
  useReorderableItemTsx1.__workletHash = 1422835521762;
  useReorderableItemTsx1.__initData = tmp12;
  let items2 = [id, orderShared, getSlotForPosition, sharedValue5, sharedValue6];
  const callback = useCallback(useReorderableItemTsx1, items2);
  let items3 = [scrollRef, scrollOffset];
  [tmp23, tmp24] = items3;
  function useReorderableItemTsx2() {
    return _undefined.get();
  }
  let items4 = [tmp24];
  useReorderableItemTsx2.__closure = items4;
  useReorderableItemTsx2.__workletHash = 16456828748263;
  useReorderableItemTsx2.__initData = tmp23;
  let items5 = [autoScrollSpeed, sharedValue, sharedValue6, callback];
  [tmp25, tmp26, tmp27, tmp28] = items5;
  function useReorderableItemTsx3(arg0, arg1) {
    const value = null != arg1 && _undefined.get();
    if (value) {
      const result = _undefined2.set(_undefined2.get() + (arg0 - arg1));
      _undefined3();
    }
  }
  let items6 = [tmp26, tmp27, tmp28];
  useReorderableItemTsx3.__closure = items6;
  useReorderableItemTsx3.__workletHash = 7441261886422;
  useReorderableItemTsx3.__initData = tmp25;
  const tmpResult = tmp(tmp2[1]);
  const animatedReaction = tmpResult.useAnimatedReaction(useReorderableItemTsx2, useReorderableItemTsx3);
  let items7 = [getOffsetForSlot, sharedValue1, sharedValue, orderShared, id, getOffsetForSlot, axes, sharedValue5, sharedValue6];
  let c1;
  let c2;
  let c3;
  let c4;
  let c5;
  let c6;
  let c7;
  [tmp30, tmp31, tmp32, tmp33, tmp34, tmp35, tmp36, tmp37, tmp38] = items7;
  function useReorderableItemTsx4() {
    if (_undefined.get()) {
      if (!_undefined2.get()) {
        const value = _undefined3.get();
        const index = value.indexOf(c3);
        if (index < 0) {
          return true;
        } else {
          const point = _undefined4(index, value);
          const tmp7 = ("xy" !== c5 || _undefined5.get() === point.x) && _undefined6.get() === point.y;
          return tmp7;
        }
      }
    }
    return false;
  }
  let items8 = [tmp31, tmp32, tmp33, tmp34, tmp35, tmp36, tmp37, tmp38];
  useReorderableItemTsx4.__closure = items8;
  useReorderableItemTsx4.__workletHash = 15749295697030;
  useReorderableItemTsx4.__initData = tmp30;
  let items9 = [closure_8, sharedValue1];
  let c0;
  [tmp39, tmp40] = items9;
  function useReorderableItemTsx5(arg0) {
    const tmp = arg0;
    if (tmp) {
      const result = _undefined.set(false);
    }
  }
  let items10 = [tmp40];
  useReorderableItemTsx5.__closure = items10;
  useReorderableItemTsx5.__workletHash = 16996935127499;
  useReorderableItemTsx5.__initData = tmp39;
  const tmpResult2 = tmp(tmp2[1]);
  const animatedReaction1 = tmpResult2.useAnimatedReaction(useReorderableItemTsx4, useReorderableItemTsx5);
  let items11 = [id, axes, liftScale, callback, scrollRef, getOffsetForSlot, onCommitOrder, onMove, orderShared, isAnyDragActive, sharedValue, sharedValue1, sharedValue2, sharedValue3, sharedValue4, sharedValue7, autoScrollSpeed, sharedValue5, sharedValue6, sharedValue8];
  const memo = liftScale.useMemo(() => {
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
    let tmp45;
    let tmp46;
    let tmp47;
    let tmp48;
    let tmp49;
    let tmp50;
    let tmp51;
    let tmp52;
    let tmp53;
    let tmp54;
    let tmp55;
    let tmp56;
    let tmp57;
    let tmp58;
    let tmp59;
    let tmp60;
    let tmp61;
    let tmp62;
    let tmp63;
    let tmp64;
    let tmp65;
    let tmp66;
    let tmp67;
    let tmp68;
    let tmp70;
    let tmp71;
    let tmp72;
    let tmp73;
    let tmp74;
    let tmp75;
    let tmp76;
    let tmp78;
    let tmp79;
    let tmp80;
    let tmp81;
    let tmp82;
    let tmp83;
    const items = [closure_9, isAnyDragActive, sharedValue, , , , , , , , , , , , , , , , , ];
    let tmp3 = sharedValue2;
    items[3] = sharedValue2;
    items[4] = sharedValue4;
    items[5] = orderShared;
    items[6] = id;
    items[7] = sharedValue7;
    items[8] = sharedValue5;
    items[9] = sharedValue6;
    let tmp = isAnyDragActive;
    let tmp2 = sharedValue;
    let tmp5 = orderShared;
    items[10] = _mod1662.measure;
    items[11] = scrollRef;
    items[12] = sharedValue3;
    items[13] = liftScale;
    items[14] = sharedValue8;
    items[15] = timing_timing.withTiming;
    items[16] = timingPresets.timingStandard;
    items[17] = _mod1715.scheduleOnRN;
    items[18] = HapticUtils.triggerHapticFeedback;
    items[19] = HapticUtils.HapticFeedbackTypes;
    [tmp14, tmp15, tmp16, tmp17, tmp18, tmp19, tmp20, tmp21, tmp22, tmp23, tmp24, tmp25, tmp26, tmp27, tmp28, tmp29, tmp30, tmp31, tmp32, tmp33] = items;
    function handleStart(arg0) {
      const obj = _undefined;
      if (!_undefined.get()) {
        const result = obj.set(true);
        const result1 = _undefined2.set(true);
        const result2 = _undefined3.set(arg0);
        set = _undefined4.set;
        const value = _undefined5.get();
        const result3 = set(value.indexOf(c5));
        const point = { x: _undefined7.get(), y: _undefined8.get() };
        set2 = _undefined6.set;
        set2(point);
        const tmp17 = _undefined9(c10);
        let tmp20 = null;
        set3 = _undefined10.set;
        if (null != tmp17) {
          const obj2 = { pageY: null, height: null };
          ({ pageY: obj3.pageY, height: obj3.height } = tmp17);
          tmp20 = obj2;
        }
        set3(tmp20);
        if (null != c12) {
          const result4 = _undefined11.set(_undefined12(tmp22, c15));
        }
        _undefined13(c17, _undefined14.DRAG_AND_DROP_START);
      }
    }
    const items1 = [tmp15, tmp16, tmp17, tmp18, tmp19, tmp20, tmp21, tmp22, tmp23, tmp24, tmp25, tmp26, tmp27, tmp28, tmp29, tmp30, tmp31, tmp32, tmp33];
    handleStart.__closure = items1;
    handleStart.__workletHash = 6899182636775;
    handleStart.__initData = tmp14;
    const items2 = [closure_10, tmp3, axes, tmp7, tmp8, callback, autoScrollSpeed, , ];
    let tmp34 = axes;
    let tmp35 = autoScrollSpeed;
    items2[7] = useReorderAutoScroll.getAutoScrollSpeed;
    items2[8] = sharedValue3;
    [tmp36, tmp37, tmp38, tmp39, tmp40, tmp41, tmp42, tmp43, tmp44] = items2;
    function handleChange(arg0, changeX) {
      if (_undefined.get() === arg0) {
        if ("xy" === c1) {
          const result = _undefined2.set(_undefined2.get() + changeX.changeX);
        }
        const result1 = _undefined3.set(_undefined3.get() + changeX.changeY);
        _undefined4();
        const result2 = _undefined5.set(_undefined6(changeX.absoluteY, _undefined7.get()));
      }
    }
    const items3 = [tmp37, tmp38, tmp39, tmp40, tmp41, tmp42, tmp43, tmp44];
    handleChange.__closure = items3;
    handleChange.__workletHash = 13368674456596;
    handleChange.__initData = tmp36;
    const items4 = [closure_11, tmp3, tmp35, tmp11, sharedValue4, tmp5, id, tmp9(15431).moveItem, getOffsetForSlot, sharedValue1, tmp34, tmp7, tmp9(5951).withTiming, tmp9(6861).timingStandard, tmp8, liftScale, sharedValue8, tmp2, tmp, tmp9(1715).scheduleOnRN, tmp9(5836).triggerHapticFeedback, tmp9(5836).HapticFeedbackTypes, onCommitOrder, onMove];
    let c1;
    let c2;
    let c3;
    let c4;
    let c5;
    let c6;
    let c7;
    let c8;
    let c9;
    let c10;
    let c11;
    let c12;
    let c13;
    let c14;
    let c15;
    let c16;
    let c17;
    let c18;
    let c19;
    let c20;
    let c21;
    let c22;
    [tmp45, tmp46, tmp47, tmp48, tmp49, tmp50, tmp51, tmp52, tmp53, tmp54, tmp55, tmp56, tmp57, tmp58, tmp59, tmp60, tmp61, tmp62, tmp63, tmp64, tmp65, tmp66, tmp67, tmp68] = items4;
    function handleFinalize(arg0, arg1) {
      const obj = _undefined;
      if (_undefined.get() === arg0) {
        const result = obj.set(null);
        const result1 = _undefined2.set(0);
        const result2 = _undefined3.set(null);
        const value = _undefined4.get();
        const value2 = _undefined5.get();
        const index = value2.indexOf(c5);
        let tmp2 = index;
        let tmp3 = value2;
        const obj3 = _undefined5;
        const tmp = !arg1 && index >= 0 && value >= 0 && index !== value;
        const tmp47 = c5;
        if (tmp) {
          const tmp5 = _undefined6(value2, index, value);
          const result3 = obj3.set(tmp5);
          tmp2 = value;
          tmp3 = tmp5;
        }
        if (tmp2 >= 0) {
          const point = _undefined7(tmp2, tmp3);
          const result4 = _undefined8.set(true);
          if ("xy" === c9) {
            const result5 = _undefined9.set(_undefined10(point.x, c12));
          }
          const result6 = _undefined11.set(_undefined10(point.y, c12));
        }
        if (null != c14) {
          const result7 = _undefined12.set(_undefined10(1, c12));
        }
        const result8 = _undefined13.set(false);
        const result9 = _undefined14.set(false);
        _undefined15(c19, _undefined16.DRAG_AND_DROP_END);
        let tmp32 = !arg1;
        if (arg1) {
          tmp32 = tmp2 < 0;
        }
        if (!tmp32) {
          tmp32 = tmp2 === value;
        }
        if (!tmp32) {
          if (null != c21) {
            const obj2 = { id: tmp47, fromIndex: value, toIndex: tmp2 };
            _undefined15(tmp33, tmp3, obj2);
          } else {
            let tmp35 = null != c22;
            const tmp34 = c22;
            if (tmp35) {
              tmp35 = value >= 0;
            }
            if (tmp35) {
              _undefined15(tmp34, value, tmp2);
            }
          }
        }
      }
    }
    const items5 = [tmp46, tmp47, tmp48, tmp49, tmp50, tmp51, tmp52, tmp53, tmp54, tmp55, tmp56, tmp57, tmp58, tmp59, tmp60, tmp61, tmp62, tmp63, tmp64, tmp65, tmp66, tmp67, tmp68];
    handleFinalize.__closure = items5;
    handleFinalize.__workletHash = 12769904275426;
    handleFinalize.__initData = tmp45;
    const Gesture = tmp9(7189).Gesture;
    const PanResult = Gesture.Pan();
    const items6 = [closure_12];
    [tmp70] = items6;
    function useReorderableItemTsx9(arg0, activate) {
      activate.activate();
    }
    useReorderableItemTsx9.__workletHash = 15849234009874;
    useReorderableItemTsx9.__initData = tmp70;
    const withRefResult = PanResult.withRef(closure_14);
    const items7 = [closure_13, handleStart];
    [tmp71, tmp72] = items7;
    function useReorderableItemTsx10() {
      _undefined("handle");
    }
    const items8 = [tmp72];
    useReorderableItemTsx10.__closure = items8;
    useReorderableItemTsx10.__workletHash = 9347857162828;
    useReorderableItemTsx10.__initData = tmp71;
    const manualActivationResult = withRefResult.manualActivation(true);
    const items9 = [closure_14, handleChange];
    [tmp73, tmp74] = items9;
    function useReorderableItemTsx11(arg0) {
      _undefined("handle", arg0);
    }
    const items10 = [tmp74];
    useReorderableItemTsx11.__closure = items10;
    useReorderableItemTsx11.__workletHash = 11147393260993;
    useReorderableItemTsx11.__initData = tmp73;
    const onTouchesDownResult = manualActivationResult.onTouchesDown(useReorderableItemTsx9);
    const items11 = [closure_15, handleFinalize];
    [tmp75, tmp76] = items11;
    function useReorderableItemTsx12(arg0, arg1) {
      _undefined("handle", arg1);
    }
    const items12 = [tmp76];
    useReorderableItemTsx12.__closure = items12;
    useReorderableItemTsx12.__workletHash = 665458889789;
    useReorderableItemTsx12.__initData = tmp75;
    const onStartResult = onTouchesDownResult.onStart(useReorderableItemTsx10);
    const onChangeResult = onStartResult.onChange(useReorderableItemTsx11);
    const onFinalizeResult = onChangeResult.onFinalize(useReorderableItemTsx12);
    const Gesture2 = tmp9(7189).Gesture;
    const PanResult1 = Gesture2.Pan();
    let result = PanResult1.activateAfterLongPress(100);
    let result1 = result.requireExternalGestureToFail(closure_14);
    const items13 = [closure_16, handleStart];
    [tmp78, tmp79] = items13;
    function useReorderableItemTsx13() {
      _undefined("hold");
    }
    const items14 = [tmp79];
    useReorderableItemTsx13.__closure = items14;
    useReorderableItemTsx13.__workletHash = 7532063149770;
    useReorderableItemTsx13.__initData = tmp78;
    const items15 = [closure_17, handleChange];
    [tmp80, tmp81] = items15;
    function useReorderableItemTsx14(arg0) {
      _undefined("hold", arg0);
    }
    const items16 = [tmp81];
    useReorderableItemTsx14.__closure = items16;
    useReorderableItemTsx14.__workletHash = 48266534433;
    useReorderableItemTsx14.__initData = tmp80;
    const items17 = [closure_18, handleFinalize];
    let c0;
    [tmp82, tmp83] = items17;
    function useReorderableItemTsx15(arg0, arg1) {
      _undefined("hold", arg1);
    }
    const items18 = [tmp83];
    useReorderableItemTsx15.__closure = items18;
    useReorderableItemTsx15.__workletHash = 10722522343999;
    useReorderableItemTsx15.__initData = tmp82;
    const onStartResult1 = result1.onStart(useReorderableItemTsx13);
    const onChangeResult1 = onStartResult1.onChange(useReorderableItemTsx14);
    let obj = { holdGesture: onChangeResult1.onFinalize(useReorderableItemTsx15), handleGesture: onFinalizeResult };
    return obj;
  }, items11);
  let items12 = [];
  ({ holdGesture, handleGesture } = memo);
  if (index > 0) {
    const push = items12.push;
    const obj11 = { name: "moveup", label: intl.string(tmp(tmp2[9]).t.eR2XSh) };
    intl = tmp(tmp2[9]).intl;
    push(obj11);
  }
  if (index < count - 1) {
    const push2 = items12.push;
    const obj12 = { name: "movedown", label: intl2.string(tmp(tmp2[9]).t.wWi0DL) };
    intl2 = tmp(tmp2[9]).intl;
    push2(obj12);
  }
  return {
    holdGesture,
    handleGesture,
    isDragging: sharedValue,
    isDropping: sharedValue1,
    positionX: sharedValue5,
    positionY: sharedValue6,
    dragOrigin: sharedValue7,
    scale: sharedValue8,
    accessibilityActions: items12,
    onAccessibilityAction: function handleAccessibilityAction(nativeEvent) {
      const actionName = nativeEvent.nativeEvent.actionName;
      if ("moveup" === actionName) {
        const value = orderShared.get();
        const index = value.indexOf(id);
        let num2 = 1;
        const clamp = _mod1662.clamp;
        _mod1662;
        const obj = orderShared;
        if ("moveup" === actionName) {
          num2 = -1;
        }
        const clampResult = clamp(index + num2, 0, value.length - 1);
        if (index >= 0) {
          if (index !== clampResult) {
            const tmp4Result = ReorderUtils;
            const moveItemResult = tmp4Result.moveItem(value, index, clampResult);
            const result = obj.set(moveItemResult);
            if (null == onCommitOrder) {
              if (onMove != null) {
                onMove(index, clampResult);
              }
            }
            const AccessibilityAnnouncer = tmp4(5407).AccessibilityAnnouncer;
            AccessibilityAnnouncer.announce(closure_8(index + 1, clampResult + 1));
          }
        }
      }
    }
  };
};
