// Module ID: 15431
// Function ID: 15432
// Name: UserProfileReorderGrid
// Dependencies: [19, 17, 21, 5396, 1662, 15421, 5949, 6859, 1114, 7187, 7508, 1715, 15422, 2]
// Exports: default

// Module 15431 (UserProfileReorderGrid)
import _mod1662 from "module_1662" /* 1662 */;
import timing_timing from "timing/timing" /* 5949 */;
import timingPresets from "timingPresets" /* 6859 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5396 */;
import size from "module_2" /* 2 */;

let dependencyMap;

let closure_4;
let hasOwnProperty;
let metroImportDefault;
let metroRequire;
let tmp21;
let tmp4;
const _modDef1662 = tmp21(1662);
({ StyleSheet: closure_4, View: hasOwnProperty } = react_native);
({ jsx: metroRequire, jsxs: metroImportDefault } = Fragment);
let closure_8 = createStyles.createStyles({ grid: { position: "relative", width: "100%" }, tile: { position: "absolute" }, unmeasured: { opacity: 0 } });
let items = [{ code: "(function getSlotOffset_UserProfileReorderGridTsx1(index,columns,itemWidth,itemHeight,gap){return{x:index%columns*(itemWidth+gap),y:Math.floor(index/columns)*(itemHeight+gap)};})" }];
[tmp4] = items;
function getSlotOffset(arg0, arg1, arg2, arg3, arg4) {
  const point = { x: arg0 % arg1 * (arg2 + arg4), y: Math.floor(arg0 / arg1) * (arg3 + arg4) };
  return point;
}
getSlotOffset.__workletHash = 13266168904076;
getSlotOffset.__initData = tmp4;
let closure_10 = { code: "(function UserProfileReorderGridTsx2(slot){let[getSlotOffset,columns,itemWidth,itemHeight,gap]=this.__closure;return getSlotOffset(slot,columns,itemWidth,itemHeight,gap);})" };
let closure_11 = { code: "(function UserProfileReorderGridTsx3(x,y,order){let[clamp,itemWidth,gap,columns,itemHeight]=this.__closure;const column=clamp(Math.floor((x+itemWidth/2)/(itemWidth+gap)),0,columns-1);const row=Math.max(Math.floor((y+itemHeight/2)/(itemHeight+gap)),0);return clamp(row*columns+column,0,order.length-1);})" };
let closure_12 = { code: "(function UserProfileReorderGridTsx4(){let[orderShared,id,getSlotOffset,columns,itemWidth,itemHeight,gap]=this.__closure;const slot=orderShared.get().indexOf(id);if(slot<0){return null;}const offset=getSlotOffset(slot,columns,itemWidth,itemHeight,gap);return{x:offset.x,y:offset.y,layoutKey:columns+\":\"+itemWidth+\":\"+itemHeight};})" };
let closure_13 = { code: "(function UserProfileReorderGridTsx5(target,previousTarget){let[isDragging,positionX,positionY,isDropping,withTiming,timingStandard]=this.__closure;if(target==null||isDragging.get()){return;}if(previousTarget==null||previousTarget.layoutKey!==target.layoutKey){positionX.set(target.x);positionY.set(target.y);isDropping.set(false);return;}if(target.x!==previousTarget.x){positionX.set(withTiming(target.x,timingStandard));}if(target.y!==previousTarget.y){positionY.set(withTiming(target.y,timingStandard));}})" };
let closure_14 = { code: "(function UserProfileReorderGridTsx6(){let[isDragging,dragOrigin,isDropping,positionX,positionY,scale]=this.__closure;const dragging=isDragging.get();const origin=dragOrigin.get();return{zIndex:dragging?20:isDropping.get()?10:0,left:dragging?origin.x:positionX.get(),top:dragging?origin.y:positionY.get(),transform:dragging?[{translateX:positionX.get()-origin.x},{translateY:positionY.get()-origin.y},{scale:scale.get()}]:[{scale:scale.get()}]};})" };
let closure_15 = react.memo(function ReorderableTileInner(id) {
  let accessibilityActions;
  let accessibilityLabel;
  let autoScrollSpeed;
  let c3;
  let columns;
  let count;
  let dragOrigin;
  let extraAccessibilityActions;
  let gap;
  let getMovedAnnouncement;
  let handleGesture;
  let holdGesture;
  let index;
  let isDragActive;
  let isDragging;
  let isDropping;
  let itemHeight;
  let itemWidth;
  let items12;
  let items13;
  let obj6;
  let onCommitOrder;
  let orderShared;
  let positionX;
  let positionY;
  let renderItem;
  let renderOverlay;
  let scale;
  let scrollOffset;
  let scrollRef;
  let stringResult;
  let tmp10;
  let tmp14;
  let tmp15;
  let tmp16;
  let tmp17;
  let tmp18;
  let tmp19;
  let tmp28;
  let tmp29;
  let tmp30;
  let tmp31;
  let tmp32;
  let tmp33;
  let tmp34;
  let tmp35;
  let tmp38;
  let tmp39;
  let tmp40;
  let tmp41;
  let tmp42;
  let tmp43;
  let tmp44;
  let tmp49;
  let tmp5;
  let tmp50;
  let tmp51;
  let tmp52;
  let tmp53;
  let tmp54;
  let tmp55;
  let tmp6;
  let tmp7;
  let tmp8;
  let tmp9;
  id = id.id;
  ({ index, columns, itemWidth, itemHeight, gap, orderShared, renderOverlay, extraAccessibilityActions } = id);
  dependencyMap = id.onExtraAccessibilityAction;
  ({ count, accessibilityLabel, isDragActive, scrollRef, scrollOffset, autoScrollSpeed, getMovedAnnouncement, onCommitOrder, renderItem } = id);
  const tmp2 = closure_8();
  let items = [closure_10, , , , , ];
  items[1] = getSlotOffset;
  items[2] = columns;
  items[3] = itemWidth;
  items[4] = itemHeight;
  items[5] = gap;
  let c0;
  let c1;
  let c2;
  c3 = undefined;
  let c4;
  [tmp5, tmp6, tmp7, tmp8, tmp9, tmp10] = items;
  const tmp3 = react;
  class UserProfileReorderGridTsx2 {
    constructor(arg0) {
      return _undefined(arg0, c1, c2, c3, c4);
    }
  }
  let items1 = [tmp6, tmp7, tmp8, tmp9, tmp10];
  UserProfileReorderGridTsx2.__closure = items1;
  UserProfileReorderGridTsx2.__workletHash = 17571168869057;
  UserProfileReorderGridTsx2.__initData = tmp5;
  const items2 = [columns, itemWidth, itemHeight, gap];
  const items3 = [closure_11, , , , , ];
  const callback = react.useCallback(UserProfileReorderGridTsx2, items2);
  const useCallback = tmp3.useCallback;
  items3[1] = _mod1662.clamp;
  items3[2] = itemWidth;
  items3[3] = gap;
  items3[4] = columns;
  items3[5] = itemHeight;
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  c4 = undefined;
  [tmp14, tmp15, tmp16, tmp17, tmp18, tmp19] = items3;
  class UserProfileReorderGridTsx3 {
    constructor(arg0, arg1, arg2) {
      const tmp = _undefined(Math.floor((arg0 + c1 / 2) / (c1 + c2)), 0, c3 - 1);
      return _undefined(Math.max(Math.floor((arg1 + c4 / 2) / (c4 + c2)), 0) * c3 + tmp, 0, arg2.length - 1);
    }
  }
  const items4 = [tmp15, tmp16, tmp17, tmp18, tmp19];
  UserProfileReorderGridTsx3.__closure = items4;
  UserProfileReorderGridTsx3.__workletHash = 11232120316604;
  UserProfileReorderGridTsx3.__initData = tmp14;
  const items5 = [columns, itemWidth, itemHeight, gap];
  const callback1 = useCallback(UserProfileReorderGridTsx3, items5);
  let obj = { id, index, count, axes: "xy", liftScale: 1.03, initialOffset: null, orderShared: null, isAnyDragActive: null, scrollRef: null, scrollOffset: null, autoScrollSpeed: null, getOffsetForSlot: null, getSlotForPosition: null, getMovedAnnouncement: null, onCommitOrder: null };
  if (typeof getSlotOffset === "function") {
    let unmeasured;
    let point = { x: index % columns * (itemWidth + gap), y: Math.floor(index / columns) * (itemHeight + gap) };
    const _Math = Math;
    obj.initialOffset = point;
    obj.orderShared = orderShared;
    obj.isAnyDragActive = isDragActive;
    obj.scrollRef = scrollRef;
    obj.scrollOffset = scrollOffset;
    obj.autoScrollSpeed = autoScrollSpeed;
    obj.getOffsetForSlot = callback;
    obj.getSlotForPosition = callback1;
    obj.getMovedAnnouncement = getMovedAnnouncement;
    obj.onCommitOrder = onCommitOrder;
    ({ isDragging, isDropping, positionX, positionY, accessibilityActions, onAccessibilityAction: c3, holdGesture, handleGesture, dragOrigin, scale } = tmp22(obj));
    tmp22(obj);
    const items6 = [closure_12, orderShared, id, tmp4, columns, itemWidth, itemHeight, gap];
    c0 = undefined;
    c1 = undefined;
    c2 = undefined;
    c3 = undefined;
    c4 = undefined;
    let c5;
    const tmp12Result = _mod1662;
    class UserProfileReorderGridTsx2 {
      constructor(arg0) {
        return _undefined(arg0, c1, c2, c3, c4);
      }
    }
    [tmp28, tmp29, tmp30, tmp31, tmp32, tmp33, tmp34, tmp35] = items6;
    class UserProfileReorderGridTsx4 {
      constructor() {
        const value = _undefined.get();
        const index = value.indexOf(c1);
        if (index < 0) {
          return null;
        } else {
          const point = { x: null, y: null, layoutKey: "" + c3 + ":" + c4 + ":" + c5 };
          ({ x: obj.x, y: obj.y } = _undefined2(index, c3, c4, c5, closure_1_6));
          const _HermesInternal = HermesInternal;
          _undefined2(index, c3, c4, c5, closure_1_6);
          return point;
        }
      }
    }
    const items7 = [tmp29, tmp30, tmp31, tmp32, tmp33, tmp34, tmp35];
    UserProfileReorderGridTsx4.__closure = items7;
    let num = 3903548205548;
    UserProfileReorderGridTsx4.__workletHash = 3903548205548;
    UserProfileReorderGridTsx4.__initData = tmp28;
    const items8 = [closure_13, isDragging, positionX, positionY, isDropping, , ];
    const useAnimatedReaction = tmp12Result.useAnimatedReaction;
    items8[5] = timing_timing.withTiming;
    items8[6] = timingPresets.timingStandard;
    c0 = undefined;
    c1 = undefined;
    c2 = undefined;
    c3 = undefined;
    c4 = undefined;
    c5 = undefined;
    [tmp38, tmp39, tmp40, tmp41, tmp42, tmp43, tmp44] = items8;
    class UserProfileReorderGridTsx5 {
      constructor(layoutKey, layoutKey2) {
        if (null != layoutKey) {
          if (!_undefined.get()) {
            if (null != layoutKey2) {
              if (layoutKey2.layoutKey === layoutKey.layoutKey) {
                if (layoutKey.x !== layoutKey2.x) {
                  const result = _undefined2.set(_undefined5(layoutKey.x, c5));
                }
                if (layoutKey.y !== layoutKey2.y) {
                  const result1 = _undefined3.set(_undefined5(layoutKey.y, c5));
                }
              }
            }
            const result2 = _undefined2.set(layoutKey.x);
            const result3 = _undefined3.set(layoutKey.y);
            const result4 = _undefined4.set(false);
          }
        }
      }
    }
    class UserProfileReorderGridTsx3 {
      constructor(arg0, arg1, arg2) {
        const tmp = _undefined(Math.floor((arg0 + c1 / 2) / (c1 + c2)), 0, c3 - 1);
        return _undefined(Math.max(Math.floor((arg1 + c4 / 2) / (c4 + c2)), 0) * c3 + tmp, 0, arg2.length - 1);
      }
    }
    tmp45[0] = tmp39;
    tmp45[1] = tmp40;
    tmp45[2] = tmp41;
    tmp45[3] = tmp42;
    tmp45[4] = tmp43;
    tmp45[5] = tmp44;
    UserProfileReorderGridTsx5.__closure = tmp45;
    let num2 = 12805572799820;
    UserProfileReorderGridTsx5.__workletHash = 12805572799820;
    UserProfileReorderGridTsx5.__initData = tmp38;
    const animatedReaction = useAnimatedReaction(UserProfileReorderGridTsx4, UserProfileReorderGridTsx5);
    const items9 = [closure_14, isDragging, dragOrigin, isDropping, positionX, positionY, scale];
    c0 = undefined;
    c1 = undefined;
    c2 = undefined;
    c3 = undefined;
    c4 = undefined;
    c5 = undefined;
    [tmp49, tmp50, tmp51, tmp52, tmp53, tmp54, tmp55] = items9;
    const tmp12Result2 = _mod1662;
    class UserProfileReorderGridTsx6 {
      constructor() {
        let items1;
        let x;
        let y;
        const value = _undefined.get();
        const point = _undefined2.get();
        let num = 20;
        if (!value) {
          let num2 = 0;
          if (_undefined3.get()) {
            num2 = 10;
          }
          num = num2;
        }
        const rect = { zIndex: num, left: x, top: y, transform: items1 };
        if (value) {
          x = point.x;
        } else {
          x = _undefined4.get();
        }
        if (value) {
          y = point.y;
        } else {
          y = _undefined5.get();
        }
        if (value) {
          const items = [{ translateX: _undefined4.get() - point.x }, , ];
          const obj = { translateX: _undefined4.get() - point.x };
          items[1] = { translateY: _undefined5.get() - point.y };
          const obj2 = { translateY: _undefined5.get() - point.y };
          items[2] = { scale: _undefined6.get() };
          items1 = items;
          const obj3 = { scale: _undefined6.get() };
        } else {
          items1 = [{ scale: _undefined6.get() }];
          const obj4 = { scale: _undefined6.get() };
        }
        return rect;
      }
    }
    const items10 = [tmp50, tmp51, tmp52, tmp53, tmp54, tmp55];
    UserProfileReorderGridTsx6.__closure = items10;
    UserProfileReorderGridTsx6.__workletHash = 14945309530702;
    UserProfileReorderGridTsx6.__initData = tmp49;
    let arr12 = accessibilityActions;
    const animatedStyle = tmp12Result2.useAnimatedStyle(UserProfileReorderGridTsx6);
    if (null != extraAccessibilityActions) {
      const items11 = [];
      HermesBuiltin.arraySpread(items11, extraAccessibilityActions, HermesBuiltin.arraySpread(items11, accessibilityActions, 0));
      arr12 = items11;
    }
    let obj2 = {
      accessible: true,
      accessibilityLabel,
      accessibilityActions: arr12,
      accessibilityHint: stringResult,
      onAccessibilityAction: function handleAccessibilityAction(nativeEvent) {
          const actionName = nativeEvent.nativeEvent.actionName;
          let someResult;
          const obj = extraAccessibilityActions;
          if (extraAccessibilityActions != null) {
            someResult = obj.some((name) => name.name === actionName);
          }
          if (someResult != null) {
            if (someResult) {
              if (closure_2 != null) {
                tmp2(id, actionName);
              }
            }
          }
          _undefined(nativeEvent);
        },
      style: items12,
      children: items13
    };
    stringResult = undefined;
    const View = _modDef1662.View;
    const tmp63 = metroImportDefault;
    if (arr12.length > 0) {
      const intl = tmp12(1114).intl;
      stringResult = intl.string(tmp12(1114).t.X2x0MF);
    }
    items12 = [tmp2.tile, , , ];
    let obj3 = { width: itemWidth };
    items12[1] = obj3;
    if (itemHeight > 0) {
      let obj4 = { height: itemHeight };
      unmeasured = obj4;
    } else {
      unmeasured = tmp2.unmeasured;
    }
    items12[2] = unmeasured;
    items12[3] = animatedStyle;
    const obj5 = { gesture: holdGesture, children: metroRequire(hasOwnProperty, obj6) };
    obj6 = { "aria-hidden": true, children: renderItem(id, handleGesture) };
    const GestureDetector = tmp12(7187).GestureDetector;
    items13 = [metroRequire(GestureDetector, obj5), ];
    let tmp65Result = null;
    const tmp65 = metroRequire;
    const tmp66 = hasOwnProperty;
    if (null != renderOverlay) {
      const obj7 = { "aria-hidden": true, pointerEvents: "box-none", style: React3.absoluteFill, children: renderOverlay(id) };
      tmp65Result = tmp65(tmp66, obj7);
    }
    items13[1] = tmp65Result;
    return tmp63(View, obj2);
  } else {
    throw new TypeError("Trying to call a non-function");
  }
});
let closure_16 = { code: "(function UserProfileReorderGridTsx7(){let[isDragActive]=this.__closure;return isDragActive.get();})" };
let closure_17 = { code: "(function UserProfileReorderGridTsx8(isActive,wasActive){let[scheduleOnRN,syncPendingIds]=this.__closure;if(wasActive!=null&&wasActive&&!isActive){scheduleOnRN(syncPendingIds);}})" };
let result = size.fileFinishedImporting("modules/user_profile/native/UserProfileReorderGrid.tsx");

export default function UserProfileReorderGrid(ids) {
  let autoScrollSpeed;
  let c19;
  let c20;
  let closure_6;
  let closure_7;
  let extraAccessibilityActions;
  let itemHeight;
  let itemWidth;
  let items6;
  let renderOverlay;
  let scrollOffset;
  let tmp10;
  let tmp11;
  let tmp12;
  let tmp13;
  let tmp14;
  ids = ids.ids;
  const columns = ids.columns;
  ({ itemWidth: dependencyMap, itemHeight } = ids);
  const gap = ids.gap;
  const scrollRef = ids.scrollRef;
  ({ getItemAccessibilityLabel: closure_6, onCommitOrder: closure_7, renderItem: closure_8, renderOverlay: getSlotOffset, extraAccessibilityActions: closure_10, onExtraAccessibilityAction: closure_11 } = ids);
  c19 = undefined;
  c20 = undefined;
  let getMovedAnnouncement = ids.getMovedAnnouncement;
  let tmp = renderItem();
  let obj = ids(1662);
  const sharedValue = obj.useSharedValue(ids);
  const obj2 = ids(1662);
  const sharedValue1 = obj2.useSharedValue(false);
  const ref = itemHeight.useRef(ids);
  const ref2 = itemHeight.useRef(false);
  const onCommitOrder = columns(7508)((arg0, arg1) => {
    ref2.current = false;
    const tmp = false !== closure_7(arg0, arg1);
    if (!tmp) {
      const result = sharedValue.set(ref.current);
    }
    return tmp;
  });
  getMovedAnnouncement = columns(7508)(getMovedAnnouncement);
  const onExtraAccessibilityAction = columns(7508)((arg0, arg1) => {
    let tmpResult;
    if (closure_11 != null) {
      tmpResult = tmp(arg0, arg1);
    }
    return tmpResult;
  });
  const items = [ids, sharedValue1, sharedValue];
  const effect = itemHeight.useEffect(() => {
    ref.current = ids;
    const tmp = ids;
    if (sharedValue1.get()) {
      ref2.current = true;
    } else {
      const result = sharedValue.set(tmp);
    }
  }, items);
  const items1 = [sharedValue1, sharedValue];
  const callback = itemHeight.useCallback(() => {
    let current = ref2.current;
    const tmp = ref2;
    if (current) {
      current = !sharedValue1.get();
    }
    if (current) {
      tmp.current = false;
      const result = sharedValue.set(ref.current);
    }
  }, items1);
  const items2 = [onCommitOrder, sharedValue1];
  let c0;
  [tmp10, tmp11] = items2;
  const tmp2 = ids;
  const tmp9 = ids(1662);
  class UserProfileReorderGridTsx7 {
    constructor() {
      return _undefined.get();
    }
  }
  const items3 = [tmp11];
  UserProfileReorderGridTsx7.__closure = items3;
  UserProfileReorderGridTsx7.__workletHash = 13522877351132;
  UserProfileReorderGridTsx7.__initData = tmp10;
  const items4 = [getMovedAnnouncement, , ];
  const useAnimatedReaction = tmp9.useAnimatedReaction;
  items4[1] = tmp2(1715).scheduleOnRN;
  items4[2] = callback;
  c0 = undefined;
  let c1;
  [tmp12, tmp13, tmp14] = items4;
  class UserProfileReorderGridTsx8 {
    constructor(arg0, arg1) {
      const tmp = null != arg1 && arg1 && !arg0;
      if (tmp) {
        _undefined(c1);
      }
    }
  }
  const items5 = [tmp13, tmp14];
  UserProfileReorderGridTsx8.__closure = items5;
  UserProfileReorderGridTsx8.__workletHash = 1897461921958;
  UserProfileReorderGridTsx8.__initData = tmp12;
  const animatedReaction = useAnimatedReaction(UserProfileReorderGridTsx7, UserProfileReorderGridTsx8);
  ({ scrollOffset: c19, autoScrollSpeed: c20 } = columns(15422)(scrollRef));
  columns(15422)(scrollRef);
  const rounded = Math.ceil(ids.length / columns);
  let num = 0;
  if (rounded > 0) {
    num = rounded * itemHeight + (rounded - 1) * gap;
  }
  const obj3 = {
    accessibilityRole: "list",
    style: items6,
    children: ids.map((id, index) => {
      const obj = { id, index, count: ids.length, accessibilityLabel: closure_6(id), columns, itemWidth: dependencyMap, itemHeight, gap, orderShared: sharedValue, isDragActive: sharedValue1, scrollRef, scrollOffset, autoScrollSpeed, getMovedAnnouncement, onCommitOrder, renderItem, renderOverlay: getSlotOffset, extraAccessibilityActions, onExtraAccessibilityAction };
      return metroRequire(closure_15, obj, id);
    })
  };
  items6 = [tmp.grid, { height: num }];
  return closure_6(scrollRef, obj3);
};
