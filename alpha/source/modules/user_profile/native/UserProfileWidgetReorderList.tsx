// Module ID: 15256
// Function ID: 15257
// Name: UserProfileWidgetReorderList
// Dependencies: [19, 17, 21, 5299, 15257, 1661, 5853, 6763, 7091, 7412, 15258, 2]
// Exports: default

// Module 15256 (UserProfileWidgetReorderList)
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import react from "react" /* 19 */;
import createStyles from "createStyles" /* 5299 */;
import size from "module_2" /* 2 */;

let closure_0, everyResult, merged, obj1, value1;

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
let closure_9 = { code: "(function UserProfileWidgetReorderListTsx3(slot,order){let[getItemTop,heights,gap]=this.__closure;return{x:0,y:getItemTop(order,heights.get(),gap,slot)};})" };
let closure_10 = { code: "(function UserProfileWidgetReorderListTsx4(_x,top,order,from){let[heights,id,gap]=this.__closure;var _itemHeights$id;const itemHeights=heights.get();const bottom=top+((_itemHeights$id=itemHeights[id])!==null&&_itemHeights$id!==void 0?_itemHeights$id:0);let to=0;let otherTop=0;for(let i=0;i<order.length;i++){var _itemHeights$order$i;const otherHeight=(_itemHeights$order$i=itemHeights[order[i]])!==null&&_itemHeights$order$i!==void 0?_itemHeights$order$i:0;if(i!==from){const otherCenter=otherTop+otherHeight/2;if(i<from?top>otherCenter:bottom>otherCenter){to++;}}otherTop+=otherHeight+gap;}return to;})" };
let closure_11 = { code: "(function UserProfileWidgetReorderListTsx5(){let[orderShared,id,getItemTop,heights,gap]=this.__closure;const order=orderShared.get();const slot=order.indexOf(id);if(slot<0){return null;}return{top:getItemTop(order,heights.get(),gap,slot),slot:slot};})" };
let closure_12 = { code: "(function UserProfileWidgetReorderListTsx6(target,previousTarget){let[isDragging,positionY,isDropping,withTiming,timingStandard]=this.__closure;if(target==null||isDragging.get()){return;}if(previousTarget==null){positionY.set(target.top);return;}if(target.top===previousTarget.top){return;}if(previousTarget.slot===target.slot){positionY.set(target.top);isDropping.set(false);return;}positionY.set(withTiming(target.top,timingStandard));})" };
let closure_13 = { code: "(function UserProfileWidgetReorderListTsx7(){let[isDragging,isDropping,positionY,scale]=this.__closure;return{zIndex:isDragging.get()?20:isDropping.get()?10:0,transform:[{translateY:positionY.get()},{scale:scale.get()}]};})" };
let closure_14 = { code: "(function UserProfileWidgetReorderListTsx8(current){let[id,height]=this.__closure;if(current[id]===height){return current;}return{...current,[id]:height};})" };
let closure_15 = react.memo(function ReorderableListItem(id) {
  let accessibilityActions;
  let autoScrollSpeed;
  let count;
  let gap;
  let getMovedAnnouncement;
  let handleGesture;
  let heights;
  let holdGesture;
  let index;
  let isAnyDragActive;
  let isDragging;
  let isDropping;
  let items13;
  let onAccessibilityAction;
  let onMove;
  let orderShared;
  let positionY;
  let renderItem;
  let scale;
  let scrollOffset;
  let scrollRef;
  let tmp10;
  let tmp11;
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
  let tmp3;
  let tmp31;
  let tmp32;
  let tmp33;
  let tmp34;
  let tmp35;
  let tmp4;
  let tmp5;
  let tmp6;
  let tmp8;
  let tmp9;
  id = id.id;
  ({ gap, orderShared, heights } = id);
  ({ index, count, isAnyDragActive, scrollRef, scrollOffset, autoScrollSpeed, onMove, getMovedAnnouncement, renderItem } = id);
  let obj = react;
  let items = [closure_9, getItemTop, heights, gap];
  let c0;
  let c1;
  let c2;
  [tmp3, tmp4, tmp5, tmp6] = items;
  class UserProfileWidgetReorderListTsx3 {
    constructor(arg0, arg1) {
      const point = { x: 0, y: _undefined(arg1, _undefined2.get(), c2, arg0) };
      return point;
    }
  }
  let items1 = [tmp4, tmp5, tmp6];
  UserProfileWidgetReorderListTsx3.__closure = items1;
  UserProfileWidgetReorderListTsx3.__workletHash = 8762262681716;
  UserProfileWidgetReorderListTsx3.__initData = tmp3;
  const items2 = [heights, gap];
  const tmp = closure_6();
  let tmp2 = getItemTop;
  const items3 = [closure_10, heights, id, gap];
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  [tmp8, tmp9, tmp10, tmp11] = items3;
  class UserProfileWidgetReorderListTsx4 {
    constructor(arg0, arg1, arg2, arg3) {
      const value = _undefined.get();
      let num = value[c1];
      if (num == null) {
        num = 0;
      }
      let num2 = 0;
      let num3 = 0;
      let num4 = 0;
      let num5 = 0;
      if (0 < arg2.length) {
        do {
          let num6 = value[arg2[num2]];
          if (num6 == null) {
            num6 = 0;
          }
          let sum1 = num4;
          if (num2 !== arg3) {
            let sum = num3 + num6 / 2;
            sum1 = num4;
            if (num2 < arg3 ? arg1 > sum : tmp2 > sum) {
              sum1 = num4 + 1;
            }
          }
          num3 = num3 + (num6 + c2);
          num2 = num2 + 1;
          num4 = sum1;
          num5 = sum1;
        } while (num2 < arg2.length);
      }
      return num5;
    }
  }
  const items4 = [tmp9, tmp10, tmp11];
  UserProfileWidgetReorderListTsx4.__closure = items4;
  UserProfileWidgetReorderListTsx4.__workletHash = 6589844231317;
  UserProfileWidgetReorderListTsx4.__initData = tmp8;
  const items5 = [id, gap, heights];
  const callback = react.useCallback(UserProfileWidgetReorderListTsx3, items2);
  const callback1 = obj.useCallback(UserProfileWidgetReorderListTsx4, items5);
  const tmp15 = heights(15257)({ id, index, count, axes: "y", liftScale: 1.03, orderShared, isAnyDragActive, scrollRef, scrollOffset, autoScrollSpeed, getOffsetForSlot: callback, getSlotForPosition: callback1, getMovedAnnouncement, onMove });
  ({ isDragging, isDropping, positionY } = tmp15);
  ({ holdGesture, handleGesture, scale, accessibilityActions, onAccessibilityAction } = tmp15);
  const items6 = [closure_11, orderShared, id, tmp2, heights, gap];
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  let c3;
  let c4;
  [tmp18, tmp19, tmp20, tmp21, tmp22, tmp23] = items6;
  const tmp13 = heights;
  const tmp17 = id(1661);
  class UserProfileWidgetReorderListTsx5 {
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
  const items7 = [tmp19, tmp20, tmp21, tmp22, tmp23];
  UserProfileWidgetReorderListTsx5.__closure = items7;
  UserProfileWidgetReorderListTsx5.__workletHash = 10742537895873;
  UserProfileWidgetReorderListTsx5.__initData = tmp18;
  const items8 = [closure_12, isDragging, positionY, isDropping, , ];
  const useAnimatedReaction = tmp17.useAnimatedReaction;
  items8[4] = id(5853).withTiming;
  items8[5] = id(6763).timingStandard;
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  c4 = undefined;
  [tmp24, tmp25, tmp26, tmp27, tmp28, tmp29] = items8;
  class UserProfileWidgetReorderListTsx6 {
    constructor(top, top2) {
      if (null != top) {
        if (!_undefined.get()) {
          if (null != top2) {
            if (top.top !== top2.top) {
              if (top2.slot === top.slot) {
                const result = _undefined2.set(top.top);
                const result1 = _undefined3.set(false);
              } else {
                const result2 = _undefined2.set(_undefined4(top.top, c4));
              }
              return tmp8;
            }
          } else {
            const result3 = _undefined2.set(top.top);
          }
        }
      }
    }
  }
  const items9 = [tmp25, tmp26, tmp27, tmp28, tmp29];
  UserProfileWidgetReorderListTsx6.__closure = items9;
  UserProfileWidgetReorderListTsx6.__workletHash = 3145242184850;
  UserProfileWidgetReorderListTsx6.__initData = tmp24;
  const animatedReaction = useAnimatedReaction(UserProfileWidgetReorderListTsx5, UserProfileWidgetReorderListTsx6);
  const items10 = [closure_13, isDragging, isDropping, positionY, scale];
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  [tmp31, tmp32, tmp33, tmp34, tmp35] = items10;
  const tmp16Result = id(1661);
  class UserProfileWidgetReorderListTsx7 {
    constructor() {
      let items;
      let num = 20;
      if (!_undefined.get()) {
        let num2 = 0;
        if (_undefined2.get()) {
          num2 = 10;
        }
        num = num2;
      }
      const obj = { zIndex: num, transform: items };
      items = [{ translateY: _undefined3.get() }, ];
      ({ translateY: _undefined3.get() });
      items[1] = { scale: _undefined4.get() };
      ({ scale: _undefined4.get() });
      return obj;
    }
  }
  const items11 = [tmp32, tmp33, tmp34, tmp35];
  UserProfileWidgetReorderListTsx7.__closure = items11;
  UserProfileWidgetReorderListTsx7.__workletHash = 496109738787;
  UserProfileWidgetReorderListTsx7.__initData = tmp31;
  const items12 = [heights, id];
  const animatedStyle = tmp16Result.useAnimatedStyle(UserProfileWidgetReorderListTsx7);
  const callback2 = obj.useCallback((nativeEvent) => {
    let tmp;
    let tmp2;
    let tmp3;
    const items = [closure_14, id, nativeEvent.nativeEvent.layout.height];
    let c0;
    let c1;
    [tmp, tmp2, tmp3] = items;
    class UserProfileWidgetReorderListTsx8 {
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
    UserProfileWidgetReorderListTsx8.__closure = items1;
    UserProfileWidgetReorderListTsx8.__workletHash = 14896157823704;
    UserProfileWidgetReorderListTsx8.__initData = tmp;
    heights.modify(UserProfileWidgetReorderListTsx8);
  }, items12);
  const GestureDetector = tmp16(7091).GestureDetector;
  const obj3 = { accessible: true, accessibilityActions, onAccessibilityAction, style: items13, children: null };
  items13 = [tmp.item, animatedStyle];
  ({ onLayout: callback2, children: renderItem(id, handleGesture) });
  View = tmp13(1661).View;
  return <GestureDetector gesture={holdGesture}>{null}</GestureDetector>;
});
let closure_16 = { code: "(function UserProfileWidgetReorderListTsx9(){let[orderShared,heights,getListHeight,gap]=this.__closure;const order=orderShared.get();const itemHeights=heights.get();const isMeasured=order.every(function(id){return itemHeights[id]!=null;});return{height:getListHeight(order,itemHeights,gap),opacity:isMeasured?1:0};})" };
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
  let obj = ids(scrollRef[5]);
  const sharedValue = obj.useSharedValue(ids);
  const obj2 = ids(scrollRef[5]);
  const sharedValue1 = obj2.useSharedValue({});
  const obj3 = ids(scrollRef[5]);
  sharedValue2 = obj3.useSharedValue(false);
  onMove = gap(scrollRef[9])(onMove);
  getMovedAnnouncement = gap(scrollRef[9])(getMovedAnnouncement);
  ({ scrollOffset: c9, autoScrollSpeed: c10 } = gap(scrollRef[10])(scrollRef));
  const items = [ids, sharedValue2, sharedValue];
  gap(scrollRef[10])(scrollRef);
  const effect = renderItem.useEffect(() => {
    if (!sharedValue2.get()) {
      const result = sharedValue.set(ids);
    }
  }, items);
  const items1 = [closure_16, sharedValue, sharedValue1, getMovedAnnouncement, gap];
  let c0;
  let c1;
  let c2;
  let c3;
  [tmp9, tmp10, tmp11, tmp12, tmp13] = items1;
  const obj4 = ids(scrollRef[5]);
  const tmp2 = scrollRef;
  const tmp6 = gap;
  class UserProfileWidgetReorderListTsx9 {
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
  UserProfileWidgetReorderListTsx9.__closure = items2;
  UserProfileWidgetReorderListTsx9.__workletHash = 6843825587723;
  UserProfileWidgetReorderListTsx9.__initData = tmp9;
  const animatedStyle = obj4.useAnimatedStyle(UserProfileWidgetReorderListTsx9);
  const obj5 = { accessibilityRole: "list", style: items3, children: ids.map((id, index) => <closure_15 key={arg0} id={arg0} index={arg1} count={ids.length} gap={gap} orderShared={sharedValue} heights={sharedValue1} isAnyDragActive={sharedValue2} scrollRef={scrollRef} scrollOffset={c9} autoScrollSpeed={c10} onMove={onMove} getMovedAnnouncement={getMovedAnnouncement} renderItem={renderItem} />) };
  items3 = [tmp.list, animatedStyle];
  View = tmp6(tmp2[5]).View;
  return sharedValue1(View, obj5);
};
