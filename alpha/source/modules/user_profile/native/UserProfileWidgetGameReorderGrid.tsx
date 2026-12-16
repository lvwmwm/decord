// Module ID: 15132
// Function ID: 15133
// Name: UserProfileWidgetGameReorderGrid
// Dependencies: [19, 17, 21, 5310, 1114, 15104, 1660, 15122, 5857, 6766, 7094, 7415, 15123, 2]
// Exports: default

// Module 15132 (UserProfileWidgetGameReorderGrid)
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1114 */;
import _mod1660 from "module_1660" /* 1660 */;
import timing_timing from "timing/timing" /* 5857 */;
import timingPresets from "timingPresets" /* 6766 */;
import useGameNameAndCoverImageDefault from "useGameNameAndCoverImage" /* 15104 */;
import react from "react" /* 19 */;
import createStyles from "createStyles" /* 5310 */;
import size from "module_2" /* 2 */;

let _HermesInternal, flag, obj1, obj6, obj7, obj8, rect, result1, result2, result3, result4, str, str2, str3, str4, tmp13, tmp14, tmp3, tmp6, value;

let tmp2;
const _modDef1660 = tmp2(1660);
function getGameMovedAnnouncement(from, to) {
  const intl = intl2.intl;
  const obj = { from, to };
  return intl.formatToPlainString(intl2.t.ndXhdC, obj);
}
let View = react_native.View;
const jsx = Fragment.jsx;
let closure_6 = createStyles.createStyles({ grid: { position: "relative", width: "100%" }, tile: { position: "absolute" }, unmeasured: { opacity: 0 } });
let items = [{ code: "(function getSlotOffset_UserProfileWidgetGameReorderGridTsx1(index,columns,itemWidth,itemHeight,gap){return{x:index%columns*(itemWidth+gap),y:Math.floor(index/columns)*(itemHeight+gap)};})" }];
[tmp2] = items;
function getSlotOffset(arg0, arg1, arg2, arg3, arg4) {
  const point = { x: arg0 % arg1 * (arg2 + arg4), y: Math.floor(arg0 / arg1) * (arg3 + arg4) };
  return point;
}
getSlotOffset.__workletHash = 11422838438734;
getSlotOffset.__initData = tmp2;
let closure_9 = { code: "(function UserProfileWidgetGameReorderGridTsx2(slot){let[getSlotOffset,columns,itemWidth,itemHeight,gap]=this.__closure;return getSlotOffset(slot,columns,itemWidth,itemHeight,gap);})" };
let closure_10 = { code: "(function UserProfileWidgetGameReorderGridTsx3(x,y,order){let[clamp,itemWidth,gap,columns,itemHeight]=this.__closure;const column=clamp(Math.floor((x+itemWidth/2)/(itemWidth+gap)),0,columns-1);const row=Math.max(Math.floor((y+itemHeight/2)/(itemHeight+gap)),0);return clamp(row*columns+column,0,order.length-1);})" };
let closure_11 = { code: "(function UserProfileWidgetGameReorderGridTsx4(){let[orderShared,gameId,getSlotOffset,columns,itemWidth,itemHeight,gap]=this.__closure;const slot=orderShared.get().indexOf(gameId);if(slot<0){return null;}const offset=getSlotOffset(slot,columns,itemWidth,itemHeight,gap);return{x:offset.x,y:offset.y,layoutKey:columns+\":\"+itemWidth+\":\"+itemHeight};})" };
let closure_12 = { code: "(function UserProfileWidgetGameReorderGridTsx5(target,previousTarget){let[isDragging,positionX,positionY,isDropping,withTiming,timingStandard]=this.__closure;if(target==null||isDragging.get()){return;}if(previousTarget==null||previousTarget.layoutKey!==target.layoutKey){positionX.set(target.x);positionY.set(target.y);isDropping.set(false);return;}if(target.x!==previousTarget.x){positionX.set(withTiming(target.x,timingStandard));}if(target.y!==previousTarget.y){positionY.set(withTiming(target.y,timingStandard));}})" };
let closure_13 = { code: "(function UserProfileWidgetGameReorderGridTsx6(){let[isDragging,dragOrigin,isDropping,positionX,positionY,scale]=this.__closure;const dragging=isDragging.get();const origin=dragOrigin.get();return{zIndex:dragging?20:isDropping.get()?10:0,left:dragging?origin.x:positionX.get(),top:dragging?origin.y:positionY.get(),transform:dragging?[{translateX:positionX.get()-origin.x},{translateY:positionY.get()-origin.y},{scale:scale.get()}]:[{scale:scale.get()}]};})" };
let closure_14 = react.memo(function ReorderableGameTile(arg0) {
  let accessibilityActions;
  let autoScrollSpeed;
  let columns;
  let count;
  let dragOrigin;
  let gameId;
  let gap;
  let handleGesture;
  let holdGesture;
  let index;
  let isDragActive;
  let isDragging;
  let isDropping;
  let itemHeight;
  let itemWidth;
  let items12;
  let onAccessibilityAction;
  let onCommitOrder;
  let orderShared;
  let positionX;
  let positionY;
  let renderGame;
  let scale;
  let scrollOffset;
  let scrollRef;
  let tmp10;
  let tmp11;
  let tmp12;
  let tmp15;
  let tmp16;
  let tmp17;
  let tmp18;
  let tmp19;
  let tmp20;
  let tmp29;
  let tmp30;
  let tmp31;
  let tmp32;
  let tmp33;
  let tmp34;
  let tmp35;
  let tmp36;
  let tmp39;
  let tmp40;
  let tmp41;
  let tmp42;
  let tmp43;
  let tmp44;
  let tmp45;
  let tmp49;
  let tmp50;
  let tmp51;
  let tmp52;
  let tmp53;
  let tmp54;
  let tmp55;
  let tmp7;
  let tmp8;
  let tmp9;
  ({ gameId, index, columns, itemWidth, itemHeight, gap, orderShared } = arg0);
  ({ count, isDragActive, scrollRef, scrollOffset, autoScrollSpeed, onCommitOrder, renderGame } = arg0);
  let tmp = closure_6();
  const tmp4 = useGameNameAndCoverImageDefault(gameId);
  let gameName = tmp4.gameName;
  let items = [closure_9, , , , , ];
  items[1] = getSlotOffset;
  items[2] = columns;
  items[3] = itemWidth;
  items[4] = itemHeight;
  items[5] = gap;
  let c0;
  let c1;
  let c2;
  let c3;
  let c4;
  [tmp7, tmp8, tmp9, tmp10, tmp11, tmp12] = items;
  const tmp5 = react;
  class UserProfileWidgetGameReorderGridTsx2 {
    constructor(arg0) {
      return closure_0(arg0, closure_1, closure_2, closure_3, closure_4);
    }
  }
  let items1 = [tmp8, tmp9, tmp10, tmp11, tmp12];
  UserProfileWidgetGameReorderGridTsx2.__closure = items1;
  UserProfileWidgetGameReorderGridTsx2.__workletHash = 14073886076035;
  UserProfileWidgetGameReorderGridTsx2.__initData = tmp7;
  const items2 = [columns, itemWidth, itemHeight, gap];
  const isLoading = tmp4.isLoading;
  const items3 = [closure_10, , , , , ];
  const callback = react.useCallback(UserProfileWidgetGameReorderGridTsx2, items2);
  const useCallback = tmp5.useCallback;
  items3[1] = _mod1660.clamp;
  items3[2] = itemWidth;
  items3[3] = gap;
  items3[4] = columns;
  items3[5] = itemHeight;
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  c4 = undefined;
  [tmp15, tmp16, tmp17, tmp18, tmp19, tmp20] = items3;
  class UserProfileWidgetGameReorderGridTsx3 {
    constructor(arg0, arg1, arg2) {
      tmp = closure_0(Math.floor((arg0 + closure_1 / 2) / (closure_1 + closure_2)), 0, closure_3 - 1);
      return closure_0(Math.max(Math.floor((arg1 + closure_4 / 2) / (closure_4 + closure_2)), 0) * closure_3 + tmp, 0, arg2.length - 1);
    }
  }
  const items4 = [tmp16, tmp17, tmp18, tmp19, tmp20];
  UserProfileWidgetGameReorderGridTsx3.__closure = items4;
  UserProfileWidgetGameReorderGridTsx3.__workletHash = 468680456958;
  UserProfileWidgetGameReorderGridTsx3.__initData = tmp15;
  const items5 = [columns, itemWidth, itemHeight, gap];
  const callback1 = useCallback(UserProfileWidgetGameReorderGridTsx3, items5);
  let obj = { id: gameId, index, count, axes: "xy", liftScale: 1.03, initialOffset: null, orderShared: null, isAnyDragActive: null, scrollRef: null, scrollOffset: null, autoScrollSpeed: null, getOffsetForSlot: null, getSlotForPosition: null, getMovedAnnouncement: null, onCommitOrder: null };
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
    obj.getMovedAnnouncement = getGameMovedAnnouncement;
    obj.onCommitOrder = onCommitOrder;
    ({ isDragging, isDropping, positionX, positionY, holdGesture, handleGesture, dragOrigin, scale, accessibilityActions, onAccessibilityAction } = tmp22(obj));
    tmp22(obj);
    const items6 = [closure_11, orderShared, gameId, tmp6, columns, itemWidth, itemHeight, gap];
    c0 = undefined;
    const tmp14Result = _mod1660;
    class UserProfileWidgetGameReorderGridTsx2 {
      constructor(arg0) {
        return closure_0(arg0, closure_1, closure_2, closure_3, closure_4);
      }
    }
    c2 = undefined;
    c3 = undefined;
    c4 = undefined;
    let c5;
    let c6;
    [tmp29, tmp30, tmp31, tmp32, tmp33, tmp34, tmp35, tmp36] = items6;
    class UserProfileWidgetGameReorderGridTsx4 {
      constructor() {
        value = closure_0.get();
        index = value.indexOf(closure_1);
        if (index < 0) {
          tmp16 = null;
          return null;
        } else {
          tmp2 = closure_2;
          tmp3 = closure_3;
          tmp4 = closure_4;
          tmp5 = closure_5;
          tmp6 = closure_6;
          tmp7 = index;
          tmp8 = closure_3;
          tmp9 = closure_4;
          tmp10 = closure_5;
          tmp11 = closure_2(index, closure_3, closure_4, closure_5, closure_6);
          point = { x: null, y: null, layoutKey: null };
          ({ x: obj.x, y: obj.y } = tmp11);
          tmp12 = globalThis;
          _HermesInternal = HermesInternal;
          str = ":";
          str2 = "";
          tmp13 = closure_3;
          str3 = ":";
          tmp14 = closure_4;
          str4 = ":";
          tmp15 = closure_5;
          point.layoutKey = "" + closure_3 + ":" + closure_4 + ":" + closure_5;
          return point;
        }
      }
    }
    const items7 = [tmp30, tmp31, tmp32, tmp33, tmp34, tmp35, tmp36];
    UserProfileWidgetGameReorderGridTsx4.__closure = items7;
    let num = 5395835905838;
    UserProfileWidgetGameReorderGridTsx4.__workletHash = 5395835905838;
    UserProfileWidgetGameReorderGridTsx4.__initData = tmp29;
    const items8 = [closure_12, isDragging, positionX, positionY, isDropping, , ];
    const useAnimatedReaction = tmp14Result.useAnimatedReaction;
    items8[5] = timing_timing.withTiming;
    items8[6] = timingPresets.timingStandard;
    c0 = undefined;
    c1 = undefined;
    c2 = undefined;
    c3 = undefined;
    class UserProfileWidgetGameReorderGridTsx3 {
      constructor(arg0, arg1, arg2) {
        tmp = closure_0(Math.floor((arg0 + closure_1 / 2) / (closure_1 + closure_2)), 0, closure_3 - 1);
        return closure_0(Math.max(Math.floor((arg1 + closure_4 / 2) / (closure_4 + closure_2)), 0) * closure_3 + tmp, 0, arg2.length - 1);
      }
    }
    c5 = undefined;
    [tmp39, tmp40, tmp41, tmp42, tmp43, tmp44, tmp45] = items8;
    class UserProfileWidgetGameReorderGridTsx5 {
      constructor(arg0, arg1) {
        if (null != arg0) {
          tmp16 = closure_0;
          if (!closure_0.get()) {
            tmp = arg1;
            if (null != arg1) {
              if (arg1.layoutKey === arg0.layoutKey) {
                if (arg0.x !== arg1.x) {
                  tmp2 = closure_1;
                  tmp3 = closure_4;
                  tmp4 = closure_5;
                  result = closure_1.set(closure_4(arg0.x, closure_5));
                }
                if (arg0.y !== arg1.y) {
                  tmp6 = closure_2;
                  tmp7 = closure_4;
                  tmp8 = closure_5;
                  result1 = closure_2.set(closure_4(arg0.y, closure_5));
                }
              }
            }
            tmp10 = closure_1;
            result2 = closure_1.set(arg0.x);
            tmp12 = closure_2;
            result3 = closure_2.set(arg0.y);
            tmp14 = closure_3;
            flag = false;
            result4 = closure_3.set(false);
            return;
          }
        }
        return;
      }
    }
    const items9 = [tmp40, tmp41, tmp42, tmp43, tmp44, tmp45];
    UserProfileWidgetGameReorderGridTsx5.__closure = items9;
    let num2 = 10417358939534;
    UserProfileWidgetGameReorderGridTsx5.__workletHash = 10417358939534;
    UserProfileWidgetGameReorderGridTsx5.__initData = tmp39;
    const animatedReaction = useAnimatedReaction(UserProfileWidgetGameReorderGridTsx4, UserProfileWidgetGameReorderGridTsx5);
    const items10 = [closure_13, isDragging, dragOrigin, isDropping, positionX, positionY, scale];
    c0 = undefined;
    c1 = undefined;
    c2 = undefined;
    c3 = undefined;
    c4 = undefined;
    c5 = undefined;
    [tmp49, tmp50, tmp51, tmp52, tmp53, tmp54, tmp55] = items10;
    const tmp14Result2 = _mod1660;
    class UserProfileWidgetGameReorderGridTsx6 {
      constructor() {
        value = closure_0.get();
        point = closure_1.get();
        num = 20;
        if (!value) {
          tmp2 = closure_2;
          num2 = 0;
          if (closure_2.get()) {
            num2 = 10;
          }
          num = num2;
        }
        rect = { zIndex: num, left: null, top: null, transform: null };
        if (value) {
          x = point.x;
        } else {
          tmp3 = closure_3;
          x = closure_3.get();
        }
        rect.left = x;
        if (value) {
          y = point.y;
        } else {
          tmp4 = closure_4;
          y = closure_4.get();
        }
        rect.top = y;
        if (value) {
          obj1 = { translateX: null };
          tmp6 = closure_3;
          obj1.translateX = closure_3.get() - point.x;
          items = [, , ];
          items[0] = obj1;
          obj6 = { translateY: null };
          tmp7 = closure_4;
          obj6.translateY = closure_4.get() - point.y;
          items[1] = obj6;
          obj7 = { scale: null };
          tmp8 = closure_5;
          obj7.scale = closure_5.get();
          items[2] = obj7;
          items1 = items;
        } else {
          obj8 = { scale: null };
          tmp5 = closure_5;
          obj8.scale = closure_5.get();
          items1 = [];
          items1[0] = obj8;
        }
        rect.transform = items1;
        return rect;
      }
    }
    const items11 = [tmp50, tmp51, tmp52, tmp53, tmp54, tmp55];
    UserProfileWidgetGameReorderGridTsx6.__closure = items11;
    UserProfileWidgetGameReorderGridTsx6.__workletHash = 1542668245900;
    UserProfileWidgetGameReorderGridTsx6.__initData = tmp49;
    const animatedStyle = tmp14Result2.useAnimatedStyle(UserProfileWidgetGameReorderGridTsx6);
    const GestureDetector = tmp14(7094).GestureDetector;
    View = _modDef1660.View;
    if (isLoading) {
      const intl = tmp14(1114).intl;
      gameName = intl.string(tmp14(1114).t.ZTNur7);
    }
    let obj3 = { accessible: true, accessibilityLabel: gameName, accessibilityActions, onAccessibilityAction, style: items12, children: null };
    items12 = [tmp.tile, , , ];
    let obj4 = { width: itemWidth };
    items12[1] = obj4;
    if (itemHeight > 0) {
      unmeasured = { height: itemHeight };
      const obj5 = { height: itemHeight };
    } else {
      unmeasured = tmp.unmeasured;
    }
    items12[2] = unmeasured;
    items12[3] = animatedStyle;
    ({ "aria-hidden": true, children: renderGame(gameId, handleGesture) });
    return <GestureDetector gesture={holdGesture}>{null}</GestureDetector>;
  } else {
    throw new TypeError("Trying to call a non-function");
  }
});
let result = size.fileFinishedImporting("modules/user_profile/native/UserProfileWidgetGameReorderGrid.tsx");

export default function UserProfileWidgetGameReorderGrid(gameIds) {
  let autoScrollSpeed;
  let c10;
  let c11;
  let itemHeight;
  let itemWidth;
  let items1;
  let scrollOffset;
  gameIds = gameIds.gameIds;
  const columns = gameIds.columns;
  ({ itemWidth: dependencyMap, itemHeight } = gameIds);
  const gap = gameIds.gap;
  const scrollRef = gameIds.scrollRef;
  const renderGame = gameIds.renderGame;
  c10 = undefined;
  c11 = undefined;
  let onCommitOrder = gameIds.onCommitOrder;
  const tmp = renderGame();
  const obj = gameIds(1660);
  const sharedValue = obj.useSharedValue(gameIds);
  const obj2 = gameIds(1660);
  const sharedValue1 = obj2.useSharedValue(false);
  onCommitOrder = columns(7415)(onCommitOrder);
  const items = [gameIds, sharedValue1, sharedValue];
  const effect = itemHeight.useEffect(() => {
    if (!sharedValue1.get()) {
      const result = sharedValue.set(gameIds);
    }
  }, items);
  ({ scrollOffset: c10, autoScrollSpeed: c11 } = columns(15123)(scrollRef));
  columns(15123)(scrollRef);
  const rounded = Math.ceil(gameIds.length / columns);
  let num = 0;
  if (rounded > 0) {
    num = rounded * itemHeight + (rounded - 1) * gap;
  }
  const obj3 = { accessibilityRole: "list", style: items1, children: gameIds.map((gameId, index) => <closure_14 key={arg0} gameId={arg0} index={arg1} count={gameIds.length} columns={columns} itemWidth={dependencyMap} itemHeight={itemHeight} gap={gap} orderShared={sharedValue} isDragActive={sharedValue1} scrollRef={scrollRef} scrollOffset={c10} autoScrollSpeed={c11} onCommitOrder={onCommitOrder} renderGame={renderGame} />) };
  items1 = [tmp.grid, { height: num }];
  return scrollRef(gap, obj3);
};
