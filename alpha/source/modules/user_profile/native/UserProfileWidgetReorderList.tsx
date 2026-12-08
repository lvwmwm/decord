// Module ID: 14925
// Function ID: 14926
// Name: UserProfileWidgetReorderList
// Dependencies: [19, 17, 21, 5189, 1658, 5737, 6642, 14923, 1711, 5622, 6970, 1113, 5198, 7291, 2]
// Exports: default

// Module 14925 (UserProfileWidgetReorderList)
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import _mod1658 from "module_1658" /* 1658 */;
import _mod1711 from "module_1711" /* 1711 */;
import HapticUtils from "HapticUtils" /* 5622 */;
import timing_timing from "timing/timing" /* 5737 */;
import timingPresets from "timingPresets" /* 6642 */;
import useReorderAutoScroll from "useReorderAutoScroll" /* 14923 */;
import react from "react" /* 19 */;
import createStyles from "createStyles" /* 5189 */;
import size from "module_2" /* 2 */;

let _undefined, closure_0, everyResult, merged, obj1, set, set2, tmp5, value1;

let tmp2;
let tmp3;
let tmp4;
let View = react_native.View;
const jsx = Fragment.jsx;
let closure_6 = createStyles.createStyles({ list: { position: "relative", width: "100%" }, item: { position: "absolute", top: 0, width: "100%" } });
let items = [{ code: "(function getItemTop_UserProfileWidgetReorderListTsx1(order,heights,gap,index){let top=0;for(let i=0;i<index;i++){var _heights$order$i;top+=((_heights$order$i=heights[order[i]])!==null&&_heights$order$i!==void 0?_heights$order$i:0)+gap;}return top;})" }];
[tmp2] = items;
function getItemTop(arg0, arg1, arg2, arg3) {
  let num = 0;
  let num2 = 0;
  let num3 = 0;
  if (0 < arg3) {
    do {
      let num4 = arg1[arg0[num]];
      if (num4 == null) {
        num4 = 0;
      }
      num2 = num2 + (num4 + arg2);
      num = num + 1;
      num3 = num2;
    } while (num < arg3);
  }
  return num3;
}
getItemTop.__workletHash = 6456417343925;
getItemTop.__initData = tmp2;
let items1 = [{ code: "(function getListHeight_UserProfileWidgetReorderListTsx2(order,heights,gap){let[getItemTop]=this.__closure;return order.length>0?getItemTop(order,heights,gap,order.length)-gap:0;})" }, getItemTop];
let c0;
[tmp3, tmp4] = items1;
function getListHeight(arg0, arg1, arg2) {
  let num = 0;
  if (arg0.length > 0) {
    num = _undefined(arg0, arg1, arg2, arg0.length) - arg2;
  }
  return num;
}
let items2 = [tmp4];
getListHeight.__closure = items2;
getListHeight.__workletHash = 9401185271471;
getListHeight.__initData = tmp3;
let closure_9 = { code: "(function UserProfileWidgetReorderListTsx3(){let[orderShared,id,getItemTop,heights,gap]=this.__closure;const order=orderShared.get();const slot=order.indexOf(id);if(slot<0){return null;}return{top:getItemTop(order,heights.get(),gap,slot),slot:slot};})" };
let closure_10 = { code: "(function UserProfileWidgetReorderListTsx4(target,previousTarget){let[isThisItemDragging,positionY,withTiming,timingStandard]=this.__closure;if(target==null||isThisItemDragging.get()){return;}if(previousTarget==null){positionY.set(target.top);return;}if(target.top===previousTarget.top){return;}positionY.set(previousTarget.slot===target.slot?target.top:withTiming(target.top,timingStandard));})" };
let closure_11 = { code: "(function UserProfileWidgetReorderListTsx5(){let[orderShared,id,heights,positionY,gap,moveItem,scheduleOnRN,triggerHapticFeedback,HapticFeedbackTypes]=this.__closure;var _itemHeights$id;const order=orderShared.get();const from=order.indexOf(id);if(from<0){return;}const itemHeights=heights.get();const top=positionY.get();const bottom=top+((_itemHeights$id=itemHeights[id])!==null&&_itemHeights$id!==void 0?_itemHeights$id:0);let to=0;let otherTop=0;for(let i=0;i<order.length;i++){var _itemHeights$order$i;const otherHeight=(_itemHeights$order$i=itemHeights[order[i]])!==null&&_itemHeights$order$i!==void 0?_itemHeights$order$i:0;if(i!==from){const otherCenter=otherTop+otherHeight/2;if(i<from?top>otherCenter:bottom>otherCenter){to++;}}otherTop+=otherHeight+gap;}const next=moveItem(order,from,to);if(next!==order){orderShared.set(next);scheduleOnRN(triggerHapticFeedback,HapticFeedbackTypes.DRAG_AND_DROP_MOVE);}})" };
let closure_12 = { code: "(function UserProfileWidgetReorderListTsx6(){let[scrollOffset]=this.__closure;return scrollOffset.get();})" };
let closure_13 = { code: "(function UserProfileWidgetReorderListTsx7(offset,previousOffset){let[isThisItemDragging,positionY,reslot]=this.__closure;if(previousOffset==null||!isThisItemDragging.get()){return;}positionY.set(positionY.get()+(offset-previousOffset));reslot();})" };
let closure_14 = { code: "(function handleStart_UserProfileWidgetReorderListTsx8(source){let[isAnyDragActive,isThisItemDragging,activeGesture,dragStartIndex,orderShared,id,measure,scrollRef,dragViewport,scale,withTiming,DRAG_SCALE,timingStandard,scheduleOnRN,triggerHapticFeedback,HapticFeedbackTypes]=this.__closure;if(isAnyDragActive.get()){return;}isAnyDragActive.set(true);isThisItemDragging.set(true);activeGesture.set(source);dragStartIndex.set(orderShared.get().indexOf(id));const viewport=measure(scrollRef);dragViewport.set(viewport==null?null:{pageY:viewport.pageY,height:viewport.height});scale.set(withTiming(DRAG_SCALE,timingStandard));scheduleOnRN(triggerHapticFeedback,HapticFeedbackTypes.DRAG_AND_DROP_START);})" };
let closure_15 = { code: "(function handleChange_UserProfileWidgetReorderListTsx9(source,event){let[activeGesture,positionY,reslot,autoScrollSpeed,getAutoScrollSpeed,dragViewport]=this.__closure;if(activeGesture.get()!==source){return;}positionY.set(positionY.get()+event.changeY);reslot();autoScrollSpeed.set(getAutoScrollSpeed(event.absoluteY,dragViewport.get()));})" };
let closure_16 = { code: "(function UserProfileWidgetReorderListTsx10(){let[isDropping]=this.__closure;isDropping.set(false);})" };
let closure_17 = { code: "(function handleFinalize_UserProfileWidgetReorderListTsx11(source){let[activeGesture,autoScrollSpeed,dragViewport,orderShared,id,isDropping,positionY,withTiming,getItemTop,heights,gap,timingStandard,_worklet_4663167795903_init_data,scale,isThisItemDragging,isAnyDragActive,scheduleOnRN,triggerHapticFeedback,HapticFeedbackTypes,dragStartIndex,onMove]=this.__closure;if(activeGesture.get()!==source){return;}activeGesture.set(null);autoScrollSpeed.set(0);dragViewport.set(null);const order=orderShared.get();const slot=order.indexOf(id);if(slot>=0){isDropping.set(true);positionY.set(withTiming(getItemTop(order,heights.get(),gap,slot),timingStandard,undefined,function handleFinalize_UserProfileWidgetReorderListTsx11([_worklet_4663167795903_init_data,isDropping]){const UserProfileWidgetReorderListTsx10=function(){isDropping.set(false);};UserProfileWidgetReorderListTsx10.__closure=[isDropping];UserProfileWidgetReorderListTsx10.__workletHash=4663167795903;UserProfileWidgetReorderListTsx10.__initData=_worklet_4663167795903_init_data;return UserProfileWidgetReorderListTsx10;}([_worklet_4663167795903_init_data,isDropping])));}scale.set(withTiming(1,timingStandard));isThisItemDragging.set(false);isAnyDragActive.set(false);scheduleOnRN(triggerHapticFeedback,HapticFeedbackTypes.DRAG_AND_DROP_END);const from=dragStartIndex.get();if(slot>=0&&from>=0&&slot!==from){scheduleOnRN(onMove,from,slot);}})" };
let closure_18 = { code: "(function UserProfileWidgetReorderListTsx12(_event,manager){manager.activate();})" };
let closure_19 = { code: "(function UserProfileWidgetReorderListTsx13(){let[handleStart]=this.__closure;handleStart('handle');})" };
let closure_20 = { code: "(function UserProfileWidgetReorderListTsx14(event){let[handleChange]=this.__closure;handleChange('handle',event);})" };
let closure_21 = { code: "(function UserProfileWidgetReorderListTsx15(){let[handleFinalize]=this.__closure;handleFinalize('handle');})" };
let closure_22 = { code: "(function UserProfileWidgetReorderListTsx16(){let[handleStart]=this.__closure;handleStart('card');})" };
let closure_23 = { code: "(function UserProfileWidgetReorderListTsx17(event){let[handleChange]=this.__closure;handleChange('card',event);})" };
let closure_24 = { code: "(function UserProfileWidgetReorderListTsx18(){let[handleFinalize]=this.__closure;handleFinalize('card');})" };
let closure_25 = { code: "(function UserProfileWidgetReorderListTsx19(){let[isThisItemDragging,isDropping,positionY,scale]=this.__closure;return{zIndex:isThisItemDragging.get()||isDropping.get()?10:0,transform:[{translateY:positionY.get()},{scale:scale.get()}]};})" };
let closure_26 = { code: "(function UserProfileWidgetReorderListTsx20(current){let[id,height]=this.__closure;if(current[id]===height){return current;}return{...current,[id]:height};})" };
let closure_27 = react.memo(function ReorderableListItem(id) {
  let cardGesture;
  let count;
  let gap;
  let handleGesture;
  let index;
  let intl;
  let intl2;
  let items16;
  let obj12;
  let obj13;
  let renderItem;
  let scrollOffset;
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
  let tmp22;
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
  let tmp35;
  let tmp36;
  let tmp37;
  let tmp38;
  let tmp39;
  let tmp40;
  let tmp43;
  let tmp44;
  let tmp45;
  let tmp46;
  let tmp47;
  id = id.id;
  ({ index, gap } = id);
  const orderShared = id.orderShared;
  const heights = id.heights;
  const isAnyDragActive = id.isAnyDragActive;
  const scrollRef = id.scrollRef;
  const autoScrollSpeed = id.autoScrollSpeed;
  const onMove = id.onMove;
  const getMovedAnnouncement = id.getMovedAnnouncement;
  let callback;
  ({ count, scrollOffset, renderItem } = id);
  let tmp2 = id;
  let tmp3 = orderShared;
  let tmp = autoScrollSpeed();
  let obj = id(orderShared[4]);
  const sharedValue = obj.useSharedValue(false);
  const obj2 = id(orderShared[4]);
  const sharedValue1 = obj2.useSharedValue(null);
  let obj3 = id(orderShared[4]);
  const sharedValue2 = obj3.useSharedValue(index);
  const obj4 = id(orderShared[4]);
  const sharedValue3 = obj4.useSharedValue(0);
  const obj5 = id(orderShared[4]);
  const sharedValue4 = obj5.useSharedValue(1);
  const obj6 = id(orderShared[4]);
  const sharedValue5 = obj6.useSharedValue(false);
  const obj7 = id(orderShared[4]);
  const sharedValue6 = obj7.useSharedValue(null);
  closure_16 = heights.useRef(undefined);
  let tmp11 = id(orderShared[4]);
  let items = [sharedValue, orderShared, id, onMove, heights, gap];
  let c0;
  let c1;
  let c2;
  let c3;
  let c4;
  [tmp12, tmp13, tmp14, tmp15, tmp16, tmp17] = items;
  class UserProfileWidgetReorderListTsx3 {
    constructor() {
      const value = _undefined.get();
      const index = value.indexOf(c1);
      let tmp2 = null;
      if (index >= 0) {
        tmp2 = { top: _undefined2(value, _undefined3.get(), c4, index), slot: index };
        const obj = { top: _undefined2(value, _undefined3.get(), c4, index), slot: index };
      }
      return tmp2;
    }
  }
  let items1 = [tmp13, tmp14, tmp15, tmp16, tmp17];
  UserProfileWidgetReorderListTsx3.__closure = items1;
  UserProfileWidgetReorderListTsx3.__workletHash = 16491116901511;
  UserProfileWidgetReorderListTsx3.__initData = tmp12;
  let items2 = [sharedValue1, sharedValue, sharedValue3, , ];
  const useAnimatedReaction = tmp11.useAnimatedReaction;
  items2[3] = tmp2(tmp3[5]).withTiming;
  items2[4] = tmp2(tmp3[6]).timingStandard;
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  [tmp18, tmp19, tmp20, tmp21, tmp22] = items2;
  class UserProfileWidgetReorderListTsx4 {
    constructor(top, top2) {
      const value = null == top || _undefined.get();
      if (!value) {
        if (null != top2) {
          if (top.top !== top2.top) {
            set = _undefined2.set;
            if (top2.slot === top.slot) {
              top = top.top;
            } else {
              top = _undefined3(top.top, c3);
            }
            const result = set(top);
          }
        } else {
          const result1 = _undefined2.set(top.top);
        }
      }
    }
  }
  let items3 = [tmp19, tmp20, tmp21, tmp22];
  UserProfileWidgetReorderListTsx4.__closure = items3;
  UserProfileWidgetReorderListTsx4.__workletHash = 2605925893373;
  UserProfileWidgetReorderListTsx4.__initData = tmp18;
  const animatedReaction = useAnimatedReaction(UserProfileWidgetReorderListTsx3, UserProfileWidgetReorderListTsx4);
  let items4 = [sharedValue2, orderShared, id, heights, sharedValue3, gap, , , , ];
  const useCallback = heights.useCallback;
  items4[6] = tmp2(tmp3[7]).moveItem;
  items4[7] = tmp2(tmp3[8]).scheduleOnRN;
  items4[8] = tmp2(tmp3[9]).triggerHapticFeedback;
  items4[9] = tmp2(tmp3[9]).HapticFeedbackTypes;
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  c4 = undefined;
  let c5;
  let c6;
  let c7;
  let c8;
  [tmp24, tmp25, tmp26, tmp27, tmp28, tmp29, tmp30, tmp31, tmp32, tmp33] = items4;
  class UserProfileWidgetReorderListTsx5 {
    constructor() {
      const value = _undefined.get();
      const index = value.indexOf(c1);
      const tmp = c1;
      if (index >= 0) {
        const value3 = _undefined2.get();
        const value4 = _undefined3.get();
        let num = value3[tmp];
        if (num == null) {
          num = 0;
        }
        let num4 = 0;
        let num5 = 0;
        let num6 = 0;
        let num7 = 0;
        if (0 < value.length) {
          do {
            let num8 = value3[value[num4]];
            if (num8 == null) {
              num8 = 0;
            }
            let sum1 = num6;
            if (num4 !== index) {
              let sum = num5 + num8 / 2;
              sum1 = num6;
              if (num4 < index ? value4 > sum : tmp3 > sum) {
                sum1 = num6 + 1;
              }
            }
            num5 = num5 + (num8 + c4);
            num4 = num4 + 1;
            num6 = sum1;
            num7 = sum1;
          } while (num4 < value.length);
        }
        const tmp11 = _undefined4(value, index, num7);
        if (tmp11 !== value) {
          const result = _undefined.set(tmp11);
          _undefined5(c7, _undefined6.DRAG_AND_DROP_MOVE);
        }
      }
    }
  }
  let items5 = [tmp25, tmp26, tmp27, tmp28, tmp29, tmp30, tmp31, tmp32, tmp33];
  UserProfileWidgetReorderListTsx5.__closure = items5;
  UserProfileWidgetReorderListTsx5.__workletHash = 4163924591546;
  UserProfileWidgetReorderListTsx5.__initData = tmp24;
  let items6 = [id, gap, orderShared, heights, sharedValue3];
  callback = useCallback(UserProfileWidgetReorderListTsx5, items6);
  let items7 = [sharedValue3, scrollOffset];
  c0 = undefined;
  [tmp35, tmp36] = items7;
  const tmp2Result = tmp2(tmp3[4]);
  class UserProfileWidgetReorderListTsx6 {
    constructor() {
      return _undefined.get();
    }
  }
  let items8 = [tmp36];
  UserProfileWidgetReorderListTsx6.__closure = items8;
  UserProfileWidgetReorderListTsx6.__workletHash = 2725363811115;
  UserProfileWidgetReorderListTsx6.__initData = tmp35;
  let items9 = [sharedValue4, sharedValue, sharedValue3, callback];
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  [tmp37, tmp38, tmp39, tmp40] = items9;
  class UserProfileWidgetReorderListTsx7 {
    constructor(arg0, arg1) {
      const value = null != arg1 && _undefined.get();
      if (value) {
        const result = _undefined2.set(_undefined2.get() + (arg0 - arg1));
        _undefined3();
      }
    }
  }
  let items10 = [tmp38, tmp39, tmp40];
  UserProfileWidgetReorderListTsx7.__closure = items10;
  UserProfileWidgetReorderListTsx7.__workletHash = 5946381343386;
  UserProfileWidgetReorderListTsx7.__initData = tmp37;
  const animatedReaction1 = tmp2Result.useAnimatedReaction(UserProfileWidgetReorderListTsx6, UserProfileWidgetReorderListTsx7);
  let items11 = [id, gap, callback, scrollRef, sharedValue1, sharedValue2, autoScrollSpeed, orderShared, heights, isAnyDragActive, sharedValue, sharedValue6, onMove, sharedValue5, sharedValue3, sharedValue4];
  const memo = obj8.useMemo(() => {
    let tmp11;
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
    let tmp22;
    let tmp23;
    let tmp24;
    let tmp25;
    let tmp26;
    let tmp27;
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
    let tmp60;
    let tmp61;
    let tmp62;
    let tmp63;
    let tmp64;
    let tmp65;
    let tmp66;
    let tmp68;
    let tmp69;
    let tmp70;
    let tmp71;
    let tmp72;
    let tmp73;
    let items = [closure_14, isAnyDragActive, sharedValue, , , , , , , , , , , , , , ];
    items[3] = sharedValue6;
    items[4] = sharedValue2;
    items[5] = orderShared;
    items[6] = id;
    const tmp = isAnyDragActive;
    const tmp2 = sharedValue;
    items[7] = _mod1658.measure;
    items[8] = scrollRef;
    items[9] = sharedValue1;
    items[10] = sharedValue4;
    items[11] = timing_timing.withTiming;
    items[12] = 1.03;
    items[13] = timingPresets.timingStandard;
    items[14] = _mod1711.scheduleOnRN;
    items[15] = HapticUtils.triggerHapticFeedback;
    items[16] = HapticUtils.HapticFeedbackTypes;
    [tmp11, tmp12, tmp13, tmp14, tmp15, tmp16, tmp17, tmp18, tmp19, tmp20, tmp21, tmp22, tmp23, tmp24, tmp25, tmp26, tmp27] = items;
    function handleStart(arg0) {
      const obj = _undefined;
      if (!_undefined.get()) {
        const result = obj.set(true);
        const result1 = _undefined2.set(true);
        const result2 = _undefined3.set(arg0);
        set = _undefined4.set;
        const value = _undefined5.get();
        const result3 = set(value.indexOf(c5));
        const tmp13 = _undefined6(c7);
        let tmp15 = null;
        set2 = _undefined7.set;
        if (null != tmp13) {
          const obj3 = { pageY: null, height: null };
          ({ pageY: obj2.pageY, height: obj2.height } = tmp13);
          tmp15 = obj3;
        }
        set2(tmp15);
        const result4 = _undefined8.set(_undefined9(c11, c12));
        _undefined10(c14, _undefined11.DRAG_AND_DROP_START);
      }
    }
    let items1 = [tmp12, tmp13, tmp14, tmp15, tmp16, tmp17, tmp18, tmp19, tmp20, tmp21, tmp22, tmp23, tmp24, tmp25, tmp26, tmp27];
    handleStart.__closure = items1;
    handleStart.__workletHash = 7662574989552;
    handleStart.__initData = tmp11;
    const items2 = [closure_15, tmp3, sharedValue3, callback, autoScrollSpeed, , ];
    items2[5] = useReorderAutoScroll.getAutoScrollSpeed;
    items2[6] = sharedValue1;
    [tmp30, tmp31, tmp32, tmp33, tmp34, tmp35, tmp36] = items2;
    function handleChange(arg0, changeY) {
      if (_undefined.get() === arg0) {
        const result = _undefined2.set(_undefined2.get() + changeY.changeY);
        _undefined3();
        const result1 = _undefined4.set(_undefined5(changeY.absoluteY, _undefined6.get()));
      }
    }
    const items3 = [tmp31, tmp32, tmp33, tmp34, tmp35, tmp36];
    handleChange.__closure = items3;
    handleChange.__workletHash = 3076468378271;
    handleChange.__initData = tmp30;
    const items4 = [closure_17, tmp3, autoScrollSpeed, tmp9, orderShared, id, sharedValue5, sharedValue3, tmp7(5737).withTiming, getItemTop, heights, gap, tmp7(6642).timingStandard, closure_16, sharedValue4, tmp2, tmp, tmp7(1711).scheduleOnRN, tmp7(5622).triggerHapticFeedback, tmp7(5622).HapticFeedbackTypes, sharedValue2, onMove];
    let c0;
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
    [tmp37, tmp38, tmp39, tmp40, tmp41, tmp42, tmp43, tmp44, tmp45, tmp46, tmp47, tmp48, tmp49, tmp50, tmp51, tmp52, tmp53, tmp54, tmp55, tmp56, tmp57, tmp58] = items4;
    function handleFinalize(arg0) {
      let tmp;
      let tmp2;
      const obj = _undefined;
      if (_undefined.get() === arg0) {
        let result = obj.set(null);
        const result1 = _undefined2.set(0);
        const result2 = _undefined3.set(null);
        const value = _undefined4.get();
        const index = value.indexOf(c4);
        if (index >= 0) {
          const result3 = _undefined5.set(true);
          set = _undefined6.set;
          const items = [c12, _undefined5];
          _undefined = undefined;
          [tmp, tmp2] = items;
          const tmp35 = _undefined7;
          const tmp41 = _undefined8(value, _undefined9.get(), c10, index);
          class UserProfileWidgetReorderListTsx10 {
            constructor() {
              result = closure_0.set(false);
              return;
            }
          }
          const items1 = [tmp2];
          UserProfileWidgetReorderListTsx10.__closure = items1;
          UserProfileWidgetReorderListTsx10.__workletHash = 4663167795903;
          UserProfileWidgetReorderListTsx10.__initData = tmp;
          const result4 = set(tmp35(tmp41, tmp42, undefined, UserProfileWidgetReorderListTsx10));
        }
        const result5 = _undefined10.set(_undefined7(1, c11));
        const result6 = _undefined11.set(false);
        const result7 = _undefined12.set(false);
        _undefined13(c17, _undefined14.DRAG_AND_DROP_END);
        const value2 = _undefined15.get();
        const tmp14 = _undefined13;
        const tmp20 = index >= 0 && value2 >= 0 && index !== value2;
        if (tmp20) {
          tmp14(c20, value2, index);
        }
      }
    }
    const items5 = [tmp38, tmp39, tmp40, tmp41, tmp42, tmp43, tmp44, tmp45, tmp46, tmp47, tmp48, tmp49, tmp50, tmp51, tmp52, tmp53, tmp54, tmp55, tmp56, tmp57, tmp58];
    handleFinalize.__closure = items5;
    handleFinalize.__workletHash = 4004504548788;
    handleFinalize.__initData = tmp37;
    const Gesture = tmp7(6970).Gesture;
    const PanResult = Gesture.Pan();
    const items6 = [closure_18];
    [tmp60] = items6;
    const withRefResult = PanResult.withRef(closure_16);
    const manualActivationResult = withRefResult.manualActivation(true);
    const tmp59 = closure_16;
    class UserProfileWidgetReorderListTsx12 {
      constructor(arg0, activate) {
        activate.activate();
      }
    }
    UserProfileWidgetReorderListTsx12.__workletHash = 10544241711168;
    UserProfileWidgetReorderListTsx12.__initData = tmp60;
    const items7 = [closure_19, handleStart];
    c0 = undefined;
    [tmp61, tmp62] = items7;
    const onTouchesDownResult = manualActivationResult.onTouchesDown(UserProfileWidgetReorderListTsx12);
    class UserProfileWidgetReorderListTsx13 {
      constructor() {
        _undefined("handle");
      }
    }
    const items8 = [tmp62];
    UserProfileWidgetReorderListTsx13.__closure = items8;
    UserProfileWidgetReorderListTsx13.__workletHash = 2292670321735;
    UserProfileWidgetReorderListTsx13.__initData = tmp61;
    const items9 = [closure_20, handleChange];
    c0 = undefined;
    [tmp63, tmp64] = items9;
    const onStartResult = onTouchesDownResult.onStart(UserProfileWidgetReorderListTsx13);
    class UserProfileWidgetReorderListTsx14 {
      constructor(arg0) {
        _undefined("handle", arg0);
      }
    }
    const items10 = [tmp64];
    UserProfileWidgetReorderListTsx14.__closure = items10;
    UserProfileWidgetReorderListTsx14.__workletHash = 3254577477068;
    UserProfileWidgetReorderListTsx14.__initData = tmp63;
    const items11 = [closure_21, handleFinalize];
    c0 = undefined;
    [tmp65, tmp66] = items11;
    const onChangeResult = onStartResult.onChange(UserProfileWidgetReorderListTsx14);
    class UserProfileWidgetReorderListTsx15 {
      constructor() {
        _undefined("handle");
      }
    }
    const items12 = [tmp66];
    UserProfileWidgetReorderListTsx15.__closure = items12;
    UserProfileWidgetReorderListTsx15.__workletHash = 7229531652673;
    UserProfileWidgetReorderListTsx15.__initData = tmp65;
    const onFinalizeResult = onChangeResult.onFinalize(UserProfileWidgetReorderListTsx15);
    const Gesture2 = tmp7(6970).Gesture;
    const PanResult1 = Gesture2.Pan();
    let result = PanResult1.activateAfterLongPress(100);
    let result1 = result.requireExternalGestureToFail(tmp59);
    const items13 = [closure_22, handleStart];
    c0 = undefined;
    [tmp68, tmp69] = items13;
    class UserProfileWidgetReorderListTsx16 {
      constructor() {
        _undefined("card");
      }
    }
    const items14 = [tmp69];
    UserProfileWidgetReorderListTsx16.__closure = items14;
    UserProfileWidgetReorderListTsx16.__workletHash = 5493071504188;
    UserProfileWidgetReorderListTsx16.__initData = tmp68;
    const items15 = [closure_23, handleChange];
    c0 = undefined;
    [tmp70, tmp71] = items15;
    const onStartResult1 = result1.onStart(UserProfileWidgetReorderListTsx16);
    class UserProfileWidgetReorderListTsx17 {
      constructor(arg0) {
        _undefined("card", arg0);
      }
    }
    const items16 = [tmp71];
    UserProfileWidgetReorderListTsx17.__closure = items16;
    UserProfileWidgetReorderListTsx17.__workletHash = 8020881221937;
    UserProfileWidgetReorderListTsx17.__initData = tmp70;
    const items17 = [closure_24, handleFinalize];
    c0 = undefined;
    [tmp72, tmp73] = items17;
    const onChangeResult1 = onStartResult1.onChange(UserProfileWidgetReorderListTsx17);
    class UserProfileWidgetReorderListTsx18 {
      constructor() {
        _undefined("card");
      }
    }
    const items18 = [tmp73];
    UserProfileWidgetReorderListTsx18.__closure = items18;
    UserProfileWidgetReorderListTsx18.__workletHash = 11635980027570;
    UserProfileWidgetReorderListTsx18.__initData = tmp72;
    let obj = { cardGesture: onChangeResult1.onFinalize(UserProfileWidgetReorderListTsx18), handleGesture: onFinalizeResult };
    return obj;
  }, items11);
  ({ cardGesture, handleGesture } = memo);
  let items12 = [closure_25, sharedValue, sharedValue5, sharedValue3, sharedValue4];
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  [tmp43, tmp44, tmp45, tmp46, tmp47] = items12;
  const tmp2Result2 = tmp2(tmp3[4]);
  class UserProfileWidgetReorderListTsx19 {
    constructor() {
      let items;
      let num;
      if (_undefined.get()) {
        num = 10;
      } else {
        num = 0;
      }
      const obj = { zIndex: num, transform: items };
      items = [{ translateY: _undefined3.get() }, ];
      ({ translateY: _undefined3.get() });
      items[1] = { scale: _undefined4.get() };
      ({ scale: _undefined4.get() });
      return obj;
    }
  }
  let items13 = [tmp44, tmp45, tmp46, tmp47];
  UserProfileWidgetReorderListTsx19.__closure = items13;
  UserProfileWidgetReorderListTsx19.__workletHash = 3625049691739;
  UserProfileWidgetReorderListTsx19.__initData = tmp43;
  let items14 = [heights, id];
  const animatedStyle = tmp2Result2.useAnimatedStyle(UserProfileWidgetReorderListTsx19);
  let items15 = [];
  const callback1 = obj8.useCallback((nativeEvent) => {
    let tmp;
    let tmp2;
    let tmp3;
    const items = [closure_26, id, nativeEvent.nativeEvent.layout.height];
    let c0;
    let c1;
    [tmp, tmp2, tmp3] = items;
    class UserProfileWidgetReorderListTsx20 {
      constructor(arg0) {
        tmp3 = nativeEvent;
        if (nativeEvent[closure_0] !== closure_1) {
          obj = {};
          tmp4 = obj;
          tmp5 = nativeEvent;
          merged = Object.assign(nativeEvent);
          obj[tmp] = tmp2;
          tmp3 = obj;
        }
        return tmp3;
      }
    }
    const items1 = [tmp2, tmp3];
    UserProfileWidgetReorderListTsx20.__closure = items1;
    UserProfileWidgetReorderListTsx20.__workletHash = 1537423994978;
    UserProfileWidgetReorderListTsx20.__initData = tmp;
    heights.modify(UserProfileWidgetReorderListTsx20);
  }, items14);
  if (index > 0) {
    const push = items15.push;
    const obj9 = { name: "moveup", label: intl.string(tmp2(tmp3[11]).t.eR2XSh) };
    intl = tmp2(tmp3[11]).intl;
    push(obj9);
  }
  if (index < count - 1) {
    const push2 = items15.push;
    const obj10 = { name: "movedown", label: intl2.string(tmp2(tmp3[11]).t.wWi0DL) };
    intl2 = tmp2(tmp3[11]).intl;
    push2(obj10);
  }
  const obj11 = { gesture: cardGesture, children: scrollRef(View, obj12) };
  const GestureDetector = tmp2(tmp3[10]).GestureDetector;
  obj12 = {
    accessible: true,
    accessibilityActions: items15,
    onAccessibilityAction: function handleAccessibilityAction(nativeEvent) {
      const actionName = nativeEvent.nativeEvent.actionName;
      if ("moveup" === actionName) {
        const value = orderShared.get();
        const index = value.indexOf(id);
        let num2 = 1;
        const clamp = _mod1658.clamp;
        _mod1658;
        const tmp2 = orderShared;
        if ("moveup" === actionName) {
          num2 = -1;
        }
        const clampResult = clamp(index + num2, 0, value.length - 1);
        const tmp9 = index < 0 || index === clampResult;
        if (!tmp9) {
          set = tmp2.set;
          const tmp5Result = useReorderAutoScroll;
          const result = set(tmp5Result.moveItem(value, index, clampResult));
          onMove(index, clampResult);
          const AccessibilityAnnouncer = tmp5(5198).AccessibilityAnnouncer;
          AccessibilityAnnouncer.announce(getMovedAnnouncement(index + 1, clampResult + 1));
        }
      }
    },
    style: items16,
    children: scrollRef(isAnyDragActive, obj13)
  };
  items16 = [tmp.item, animatedStyle];
  obj13 = { onLayout: callback1, children: renderItem(id, handleGesture) };
  View = gap(tmp3[4]).View;
  return scrollRef(GestureDetector, obj11);
});
let closure_28 = { code: "(function UserProfileWidgetReorderListTsx21(){let[orderShared,heights,getListHeight,gap]=this.__closure;const order=orderShared.get();const itemHeights=heights.get();const isMeasured=order.every(function(id){return itemHeights[id]!=null;});return{height:getListHeight(order,itemHeights,gap),opacity:isMeasured?1:0};})" };
let result = size.fileFinishedImporting("modules/user_profile/native/UserProfileWidgetReorderList.tsx");

export default function UserProfileWidgetReorderList(ids) {
  let autoScrollSpeed;
  let c10;
  let c9;
  let getMovedAnnouncement;
  let items3;
  let onMove;
  let scrollOffset;
  let tmp10;
  let tmp11;
  let tmp12;
  let tmp13;
  let tmp9;
  ids = ids.ids;
  const gap = ids.gap;
  const scrollRef = ids.scrollRef;
  const renderItem = ids.renderItem;
  let sharedValue2;
  onMove = undefined;
  getMovedAnnouncement = undefined;
  c9 = undefined;
  c10 = undefined;
  ({ onMove, getMovedAnnouncement } = ids);
  const tmp = sharedValue2();
  let obj = ids(scrollRef[4]);
  const sharedValue = obj.useSharedValue(ids);
  const obj2 = ids(scrollRef[4]);
  const sharedValue1 = obj2.useSharedValue({});
  const obj3 = ids(scrollRef[4]);
  sharedValue2 = obj3.useSharedValue(false);
  onMove = gap(scrollRef[13])(onMove);
  getMovedAnnouncement = gap(scrollRef[13])(getMovedAnnouncement);
  ({ scrollOffset: c9, autoScrollSpeed: c10 } = gap(scrollRef[7])(scrollRef));
  const items = [ids, sharedValue2, sharedValue];
  gap(scrollRef[7])(scrollRef);
  const effect = renderItem.useEffect(() => {
    if (!sharedValue2.get()) {
      const result = sharedValue.set(ids);
    }
  }, items);
  const items1 = [closure_28, sharedValue, sharedValue1, getMovedAnnouncement, gap];
  let c0;
  let c1;
  let c2;
  let c3;
  [tmp9, tmp10, tmp11, tmp12, tmp13] = items1;
  const obj4 = ids(scrollRef[4]);
  const tmp2 = scrollRef;
  const tmp6 = gap;
  class UserProfileWidgetReorderListTsx21 {
    constructor() {
      value = closure_0.get();
      value1 = closure_1.get();
      closure_0 = value1;
      obj1 = { height: null, opacity: null };
      everyResult = value.every((item) => null != value2[item]);
      obj1.height = closure_2(value, value1, closure_3);
      num = 0;
      if (everyResult) {
        num = 1;
      }
      obj1.opacity = num;
      return obj1;
    }
  }
  const items2 = [tmp10, tmp11, tmp12, tmp13];
  UserProfileWidgetReorderListTsx21.__closure = items2;
  UserProfileWidgetReorderListTsx21.__workletHash = 5427626264657;
  UserProfileWidgetReorderListTsx21.__initData = tmp9;
  const animatedStyle = obj4.useAnimatedStyle(UserProfileWidgetReorderListTsx21);
  const obj5 = { accessibilityRole: "list", style: items3, children: ids.map((id, index) => <closure_27 key={arg0} id={arg0} index={arg1} count={ids.length} gap={gap} orderShared={sharedValue} heights={sharedValue1} isAnyDragActive={sharedValue2} scrollRef={scrollRef} scrollOffset={c9} autoScrollSpeed={c10} onMove={onMove} getMovedAnnouncement={getMovedAnnouncement} renderItem={renderItem} />) };
  items3 = [tmp.list, animatedStyle];
  View = tmp6(tmp2[4]).View;
  return sharedValue1(View, obj5);
};
