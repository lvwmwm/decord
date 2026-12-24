// Module ID: 15429
// Function ID: 15430
// Name: useSortable
// Dependencies: [19, 15430, 1662, 5936, 1114, 2340, 2]
// Exports: useSortable

// Module 15429 (useSortable)
import intl4 from "intl" /* 1114 */;
import _modDef2340 from "module_2340" /* 2340 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const TRANSITION_PHYSICS = { mass: 0.5, damping: 80, stiffness: 320 };
let closure_5 = { mass: 0.5, damping: 500, stiffness: 200 };
let closure_6 = { top: 0, bottom: 0, left: 0, right: 0, height: 0, width: 0 };
let closure_7 = { code: "(function useSortableNativeTsx1(){let[sizeInitialized,disabled,dragDisabled,dragSource,id,dropTarget,itemLayout,gap,withSpring,OPACITY_SPRING_PHYSICS]=this.__closure;var _dragSource,_dropTarget,_target$state,_dragSource$get$heigh,_dragSource2;if(!sizeInitialized.get()||disabled||dragDisabled)return{opacity:disabled?0.7:1,height:'auto',top:0};const isDragSource=((_dragSource=dragSource)===null||_dragSource===void 0||(_dragSource=_dragSource.get())===null||_dragSource===void 0?void 0:_dragSource.id)===id;const target=(_dropTarget=dropTarget)===null||_dropTarget===void 0?void 0:_dropTarget.get();const isDropTarget=(target===null||target===void 0?void 0:target.id)===id;const dropState=(_target$state=target===null||target===void 0?void 0:target.state)!==null&&_target$state!==void 0?_target$state:'self';const itemHeight=itemLayout.get().height;const itemWidth=itemLayout.get().width;const dragSourceHeight=(_dragSource$get$heigh=(_dragSource2=dragSource)===null||_dragSource2===void 0||(_dragSource2=_dragSource2.get())===null||_dragSource2===void 0?void 0:_dragSource2.height)!==null&&_dragSource$get$heigh!==void 0?_dragSource$get$heigh:itemHeight;const collapse=isDragSource&&dropState!=='self';const grow=isDropTarget&&dropState!=='self'&&dropState!=='drop-into';const targetHeight=collapse?0:grow?itemHeight+dragSourceHeight+gap:itemHeight;return{opacity:isDragSource?withSpring(0,OPACITY_SPRING_PHYSICS,'animate-always'):1,height:isDragSource||isDropTarget?targetHeight:itemHeight,width:itemWidth,top:grow&&dropState==='before'?dragSourceHeight+gap:0,marginBottom:collapse?0:gap};})" };
let closure_8 = { code: "(function useSortableNativeTsx2(values){let[gestureState,isScrolling,sharedId,id,withSpring,TRANSITION_PHYSICS]=this.__closure;var _gestureState,_isScrolling;const isDragging=((_gestureState=gestureState)===null||_gestureState===void 0?void 0:_gestureState.get().mode)==='drag';const shouldAnimate=isDragging&&((_isScrolling=isScrolling)===null||_isScrolling===void 0?void 0:_isScrolling.get())===false&&sharedId.get()===id;return{animations:{originY:shouldAnimate?withSpring(values.targetOriginY,TRANSITION_PHYSICS,'animate-always'):values.targetOriginY,height:shouldAnimate?withSpring(values.targetHeight,TRANSITION_PHYSICS,'animate-always'):values.targetHeight,width:shouldAnimate?withSpring(values.targetWidth,TRANSITION_PHYSICS,'animate-always'):values.targetWidth},initialValues:{originY:values.currentOriginY,height:values.currentHeight,width:values.currentWidth}};})" };
let size = size_mod;
let result = size.fileFinishedImporting("design/components/DragAndDrop/native/useSortable.native.tsx");

export { TRANSITION_PHYSICS };
export function useSortable(id, accessibilityLabel) {
  let dragSource;
  let gap;
  let items12;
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
  let tmp28;
  let tmp29;
  let tmp30;
  let tmp31;
  let tmp32;
  let tmp33;
  let tmp34;
  _require = id;
  let obj = arg2;
  if (arg2 === undefined) {
    obj = {};
  }
  let unregisterItem;
  let tmp = _require;
  let tmp2 = unregisterItem;
  let obj2 = require("SortableListContext");
  const sortableListContext = obj2.useSortableListContext();
  const registerItem = sortableListContext.registerItem;
  unregisterItem = sortableListContext.unregisterItem;
  const moveItem = sortableListContext.moveItem;
  const gestureState = sortableListContext.gestureState;
  const dropTarget = sortableListContext.dropTarget;
  const isScrolling = sortableListContext.isScrolling;
  const disabled = obj.disabled;
  const dragDisabled = obj.dragDisabled;
  const recyclerKey = obj.recyclerKey;
  let obj3 = moveItem;
  ({ gap, dragSource } = sortableListContext);
  let ref = moveItem.useRef(accessibilityLabel);
  ref.current = accessibilityLabel;
  const getAccessibilityLabel = moveItem.useCallback(() => ref.current, []);
  let obj4 = require("module_1662");
  const animatedRef = obj4.useAnimatedRef();
  const obj5 = require("module_1662");
  const sharedValue = obj5.useSharedValue(false);
  const obj6 = require("module_1662");
  const sharedValue1 = obj6.useSharedValue(id);
  const obj7 = require("module_1662");
  const sharedValue2 = obj7.useSharedValue(disabled);
  ref = moveItem.useRef(disabled);
  let items = [dragDisabled, sharedValue, disabled, dragDisabled, dragSource, id, dropTarget, sharedValue2, gap, , ];
  const useAnimatedStyle = require("module_1662").useAnimatedStyle;
  const tmp10 = require("module_1662");
  items[9] = require("spring/spring").withSpring;
  items[10] = dropTarget;
  let c6;
  let c7;
  let c8;
  let c9;
  [tmp11, tmp12, tmp13, tmp14, tmp15, tmp16, tmp17, tmp18, tmp19, tmp20, tmp21] = items;
  function useSortableNativeTsx1() {
    let num4;
    let num5;
    if (_undefined.get()) {
      const tmp = c1;
      if (!tmp) {
        const tmp2 = c2;
        if (!tmp2) {
          id = undefined;
          if (c3 != null) {
            const value = obj.get();
            if (value != null) {
              id = value.id;
            }
          }
          let value3;
          const obj2 = c5;
          if (c5 != null) {
            value3 = obj2.get();
          }
          let id1;
          if (value3 != null) {
            id1 = value3.id;
          }
          let str;
          if (value3 != null) {
            str = value3.state;
          }
          if (str == null) {
            str = "self";
          }
          let height = _undefined2.get().height;
          let height1;
          const width = _undefined2.get().width;
          if (c3 != null) {
            const value4 = obj.get();
            if (value4 != null) {
              height1 = value4.height;
            }
          }
          if (height1 == null) {
            height1 = height;
          }
          let num2 = 0;
          if (!(tmp12 && "self" !== str)) {
            let sum = height;
            if (tmp14 && "self" !== str && "drop-into" !== str) {
              sum = height + height1 + c7;
            }
            num2 = sum;
          }
          let num3 = 1;
          if (id === c4) {
            num3 = _undefined3(0, c9, "animate-always");
          }
          size = { opacity: num3, height, width, top: num4, marginBottom: num5 };
          if (id === c4) {
            height = num2;
          }
          num4 = 0;
          if (tmp14 && "self" !== str && "drop-into" !== str) {
            num4 = 0;
            if ("before" === str) {
              num4 = height1 + c7;
            }
          }
          num5 = 0;
          if (!(tmp12 && "self" !== str)) {
            num5 = c7;
          }
          return size;
        }
      }
    }
    let opacity = 1;
    if (c1) {
      opacity = 0.7;
    }
    return { opacity, height: "auto", top: 0 };
  }
  const items1 = [tmp12, tmp13, tmp14, tmp15, tmp16, tmp17, tmp18, tmp19, tmp20, tmp21];
  useSortableNativeTsx1.__closure = items1;
  useSortableNativeTsx1.__workletHash = 11794252154947;
  useSortableNativeTsx1.__initData = tmp11;
  const animatedStyle = useAnimatedStyle(useSortableNativeTsx1);
  const items2 = [sharedValue2, sharedValue];
  const callback1 = obj3.useCallback((arg0) => {
    const current = ref.current;
    let top = arg0.y;
    const tmp = ref;
    if (top == null) {
      top = current.top;
    }
    let left = arg0.x;
    if (left == null) {
      left = current.left;
    }
    let height = arg0.height;
    if (height == null) {
      height = current.height;
    }
    let width = arg0.width;
    if (width == null) {
      width = current.width;
    }
    size = { top, bottom: top + height, left, right: left + width, height, width };
    const tmp2 = null == arg0.height && null == arg0.width;
    if (!tmp2) {
      const result = sharedValue.set(true);
    }
    tmp.current = size;
    const result1 = sharedValue2.set(size);
    return size;
  }, items2);
  const items3 = [animatedRef, callback1];
  const callback2 = obj3.useCallback(() => {
    const obj = {};
    const current = animatedRef.current;
    if (current != null) {
      current.measure((x, y) => {
        obj.x = x;
        obj.y = y;
      });
    }
    return callback1(obj);
  }, items3);
  const items4 = [getAccessibilityLabel, id, sharedValue1, disabled, dragDisabled, recyclerKey, gestureState, dropTarget, registerItem, unregisterItem, callback1, callback2];
  const callback3 = obj3.useCallback((arg0) => {
    let tmp17;
    let mode;
    if (gestureState != null) {
      mode = obj.get().mode;
    }
    let mode1;
    if (gestureState != null) {
      mode1 = obj.get().mode;
    }
    let tmp3 = null == mode1;
    if (tmp3) {
      let value;
      const obj2 = dropTarget;
      if (dropTarget != null) {
        value = obj2.get();
      }
      tmp3 = null != value;
    }
    if ("drag" !== mode) {
      if (!tmp3) {
        const tmp5 = null != sharedValue1.get() && obj3.get() !== id;
        if (tmp5) {
          unregisterItem(sharedValue1.get());
          const result = obj3.set(id);
        }
        const obj4 = { layout: callback1(arg0), updateLayout: callback2, disabled: tmp17, recyclerKey, getAccessibilityLabel };
        tmp17 = true === disabled;
        const tmp13 = registerItem;
        const tmp14 = id;
        if (!tmp17) {
          tmp17 = true === dragDisabled;
        }
        tmp13(tmp14, obj4);
      }
    }
  }, items4);
  const items5 = [callback3];
  const callback4 = obj3.useCallback((nativeEvent) => {
    const layout = nativeEvent.nativeEvent.layout;
    const point = { x: layout.x, y: layout.y };
    callback3(point);
  }, items5);
  const items6 = [callback3];
  const callback5 = obj3.useCallback((nativeEvent) => {
    const layout = nativeEvent.nativeEvent.layout;
    size = { width: layout.width, height: layout.height };
    callback3(size);
  }, items6);
  const items7 = [recyclerKey, gestureState, isScrolling, sharedValue1, id, , ];
  const useCallback = obj3.useCallback;
  items7[5] = tmp(tmp2[3]).withSpring;
  items7[6] = gestureState;
  let c0;
  let c1;
  let c2;
  let c3;
  let c4;
  let c5;
  [tmp28, tmp29, tmp30, tmp31, tmp32, tmp33, tmp34] = items7;
  function useSortableNativeTsx2(originY) {
    let targetHeight;
    let targetOriginY;
    let targetWidth;
    let mode;
    const obj = c0;
    if (c0 != null) {
      mode = obj.get().mode;
    }
    let tmp2 = "drag" === mode;
    if (tmp2) {
      let value;
      const obj2 = c1;
      if (c1 != null) {
        value = obj2.get();
      }
      tmp2 = false === value;
    }
    if (tmp2) {
      tmp2 = _undefined2.get() === c3;
    }
    if (tmp2) {
      targetOriginY = _undefined3(originY.targetOriginY, c5, "animate-always");
    } else {
      targetOriginY = originY.targetOriginY;
    }
    size = { originY: targetOriginY, height: targetHeight, width: targetWidth };
    if (tmp2) {
      targetHeight = _undefined3(originY.targetHeight, c5, "animate-always");
    } else {
      targetHeight = originY.targetHeight;
    }
    if (tmp2) {
      targetWidth = _undefined3(originY.targetWidth, c5, "animate-always");
    } else {
      targetWidth = originY.targetWidth;
    }
    return { animations: size, initialValues: { originY: originY.currentOriginY, height: originY.currentHeight, width: originY.currentWidth } };
  }
  const items8 = [tmp29, tmp30, tmp31, tmp32, tmp33, tmp34];
  useSortableNativeTsx2.__closure = items8;
  useSortableNativeTsx2.__workletHash = 2616028836554;
  useSortableNativeTsx2.__initData = tmp28;
  const items9 = [id, sharedValue1, gestureState, isScrolling];
  const callback6 = useCallback(useSortableNativeTsx2, items9);
  const effect = obj3.useEffect(() => () => {
    unregisterItem(id);
  }, []);
  const items10 = [animatedRef, animatedStyle, callback6, callback4];
  const items11 = [id, disabled, dragDisabled, moveItem];
  const memo = obj3.useMemo(() => ({ ref: animatedRef, style: animatedStyle, layout: callback6, onLayout: callback4 }), items10);
  const memo1 = obj3.useMemo(() => {
    let intl;
    let intl2;
    let intl3;
    let items;
    const tmp = disabled;
    if (!tmp) {
      let obj;
      const tmp2 = dragDisabled;
      if (!tmp2) {
        obj = {
          accessibilityHint: intl.string(_modDef2340.IdLbJn),
          accessibilityActions: items,
          onAccessibilityAction(nativeEvent) {
                const actionName = nativeEvent.nativeEvent.actionName;
                if ("move-up" === actionName) {
                  moveItem(id, "up");
                } else if ("move-down" === actionName) {
                  moveItem(id, "down");
                }
              }
        };
        intl = intl4.intl;
        const obj2 = { name: "move-up", label: intl2.string(_modDef2340.mRmvIb) };
        intl2 = intl4.intl;
        items = [obj2, ];
        const obj3 = { name: "move-down", label: intl3.string(_modDef2340.xjVHBb) };
        intl3 = intl4.intl;
        items[1] = obj3;
      }
      return obj;
    }
    obj = { accessibilityHint: "fileBytes", accessibilityActions: "AnalyticEvents", onAccessibilityAction: "AnalyticEvents" };
  }, items11);
  const accessibilityHint = memo1.accessibilityHint;
  const accessibilityActions = memo1.accessibilityActions;
  const onAccessibilityAction = memo1.onAccessibilityAction;
  const obj8 = { animatedWrapperProps: memo, itemProps: obj3.useMemo(() => ({ onLayout: callback5, disabled: true === disabled, accessibilityHint, accessibilityActions, onAccessibilityAction }), items12) };
  items12 = [callback5, disabled, accessibilityHint, accessibilityActions, onAccessibilityAction];
  return obj8;
}
