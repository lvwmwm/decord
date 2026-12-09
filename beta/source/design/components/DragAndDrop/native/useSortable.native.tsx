// Module ID: 14908
// Function ID: 14909
// Name: useSortable
// Dependencies: [19, 14909, 1658, 5719, 2]
// Exports: useSortable

// Module 14908 (useSortable)
import _mod1658 from "module_1658" /* 1658 */;
import spring_spring from "spring/spring" /* 5719 */;
import SortableListContext from "SortableListContext" /* 14909 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

const TRANSITION_PHYSICS = { mass: 0.5, damping: 80, stiffness: 320 };
let closure_4 = { mass: 0.5, damping: 500, stiffness: 200 };
let closure_5 = { top: 0, bottom: 0, left: 0, right: 0, height: 0, width: 0 };
let closure_6 = { code: "(function useSortableNativeTsx1(){let[sizeInitialized,disabled,dragDisabled,dragSource,id,dropTarget,itemLayout,gap,withSpring,OPACITY_SPRING_PHYSICS]=this.__closure;var _dragSource,_dropTarget,_target$state,_dragSource$get$heigh,_dragSource2;if(!sizeInitialized.get()||disabled||dragDisabled)return{opacity:disabled?0.7:1,height:'auto',top:0};const isDragSource=((_dragSource=dragSource)===null||_dragSource===void 0||(_dragSource=_dragSource.get())===null||_dragSource===void 0?void 0:_dragSource.id)===id;const target=(_dropTarget=dropTarget)===null||_dropTarget===void 0?void 0:_dropTarget.get();const isDropTarget=(target===null||target===void 0?void 0:target.id)===id;const dropState=(_target$state=target===null||target===void 0?void 0:target.state)!==null&&_target$state!==void 0?_target$state:'self';const itemHeight=itemLayout.get().height;const itemWidth=itemLayout.get().width;const dragSourceHeight=(_dragSource$get$heigh=(_dragSource2=dragSource)===null||_dragSource2===void 0||(_dragSource2=_dragSource2.get())===null||_dragSource2===void 0?void 0:_dragSource2.height)!==null&&_dragSource$get$heigh!==void 0?_dragSource$get$heigh:itemHeight;const collapse=isDragSource&&dropState!=='self';const grow=isDropTarget&&dropState!=='self'&&dropState!=='drop-into';const targetHeight=collapse?0:grow?itemHeight+dragSourceHeight+gap:itemHeight;return{opacity:isDragSource?withSpring(0,OPACITY_SPRING_PHYSICS,'animate-always'):1,height:isDragSource||isDropTarget?targetHeight:itemHeight,width:itemWidth,top:grow&&dropState==='before'?dragSourceHeight+gap:0,marginBottom:collapse?0:gap};})" };
let closure_7 = { code: "(function useSortableNativeTsx2(values){let[gestureState,isScrolling,sharedId,id,withSpring,TRANSITION_PHYSICS]=this.__closure;var _gestureState,_isScrolling;const isDragging=((_gestureState=gestureState)===null||_gestureState===void 0?void 0:_gestureState.get().mode)==='drag';const shouldAnimate=isDragging&&((_isScrolling=isScrolling)===null||_isScrolling===void 0?void 0:_isScrolling.get())===false&&sharedId.get()===id;return{animations:{originY:shouldAnimate?withSpring(values.targetOriginY,TRANSITION_PHYSICS,'animate-always'):values.targetOriginY,height:shouldAnimate?withSpring(values.targetHeight,TRANSITION_PHYSICS,'animate-always'):values.targetHeight,width:shouldAnimate?withSpring(values.targetWidth,TRANSITION_PHYSICS,'animate-always'):values.targetWidth},initialValues:{originY:values.currentOriginY,height:values.currentHeight,width:values.currentWidth}};})" };
let size = size_mod;
let result = size.fileFinishedImporting("design/components/DragAndDrop/native/useSortable.native.tsx");

export { TRANSITION_PHYSICS };
export function useSortable(id) {
  let dragSource;
  let gap;
  let items10;
  let items11;
  let tmp10;
  let tmp11;
  let tmp12;
  let tmp13;
  let tmp14;
  let tmp15;
  let tmp16;
  let tmp17;
  let tmp18;
  let tmp19;
  let tmp26;
  let tmp27;
  let tmp28;
  let tmp29;
  let tmp30;
  let tmp31;
  let tmp32;
  let tmp9;
  let closure_0 = id;
  let obj = arg1;
  if (arg1 === undefined) {
    obj = {};
  }
  let tmp = require;
  let tmp2 = dependencyMap;
  let obj2 = SortableListContext;
  const sortableListContext = obj2.useSortableListContext();
  const registerItem = sortableListContext.registerItem;
  const unregisterItem = sortableListContext.unregisterItem;
  const gestureState = sortableListContext.gestureState;
  const dropTarget = sortableListContext.dropTarget;
  const isScrolling = sortableListContext.isScrolling;
  const disabled = obj.disabled;
  const dragDisabled = obj.dragDisabled;
  const recyclerKey = obj.recyclerKey;
  ({ gap, dragSource } = sortableListContext);
  const obj3 = _mod1658;
  const animatedRef = obj3.useAnimatedRef();
  const obj4 = _mod1658;
  const sharedValue = obj4.useSharedValue(false);
  const obj5 = _mod1658;
  const sharedValue1 = obj5.useSharedValue(id);
  const obj6 = _mod1658;
  const sharedValue2 = obj6.useSharedValue(closure_5);
  let closure_12 = react.useRef(closure_5);
  const items = [closure_6, sharedValue, disabled, dragDisabled, dragSource, id, dropTarget, sharedValue2, gap, , ];
  const useAnimatedStyle = _mod1658.useAnimatedStyle;
  items[9] = spring_spring.withSpring;
  items[10] = closure_4;
  let c6;
  let c7;
  let c8;
  let c9;
  [tmp9, tmp10, tmp11, tmp12, tmp13, tmp14, tmp15, tmp16, tmp17, tmp18, tmp19] = items;
  function useSortableNativeTsx1() {
    let num4;
    let num5;
    if (_undefined.get()) {
      const tmp = c1;
      if (!tmp) {
        const tmp2 = c2;
        if (!tmp2) {
          let id;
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
  const items1 = [tmp10, tmp11, tmp12, tmp13, tmp14, tmp15, tmp16, tmp17, tmp18, tmp19];
  useSortableNativeTsx1.__closure = items1;
  useSortableNativeTsx1.__workletHash = 11794252154947;
  useSortableNativeTsx1.__initData = tmp9;
  const animatedStyle = useAnimatedStyle(useSortableNativeTsx1);
  const items2 = [sharedValue2, sharedValue];
  const callback = obj7.useCallback((arg0) => {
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
  const items3 = [animatedRef, callback];
  const callback1 = obj7.useCallback(() => {
    const obj = {};
    const current = animatedRef.current;
    if (current != null) {
      current.measure((x, y) => {
        obj.x = x;
        obj.y = y;
      });
    }
    return callback(obj);
  }, items3);
  const items4 = [id, sharedValue1, disabled, dragDisabled, recyclerKey, gestureState, dropTarget, registerItem, unregisterItem, callback, callback1];
  const callback2 = obj7.useCallback((arg0) => {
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
        const tmp5 = null != sharedValue1.get() && obj3.get() !== closure_0;
        if (tmp5) {
          unregisterItem(sharedValue1.get());
          const result = obj3.set(closure_0);
        }
        let tmp18 = true === disabled;
        const tmp13 = callback(arg0);
        const tmp14 = registerItem;
        if (!tmp18) {
          tmp18 = true === dragDisabled;
        }
        tmp14(closure_0, tmp13, callback1, tmp18, recyclerKey);
      }
    }
  }, items4);
  const items5 = [callback2];
  const callback3 = obj7.useCallback((nativeEvent) => {
    const layout = nativeEvent.nativeEvent.layout;
    const point = { x: layout.x, y: layout.y };
    callback2(point);
  }, items5);
  const items6 = [callback2];
  const callback4 = obj7.useCallback((nativeEvent) => {
    const layout = nativeEvent.nativeEvent.layout;
    size = { width: layout.width, height: layout.height };
    callback2(size);
  }, items6);
  const items7 = [closure_7, gestureState, isScrolling, sharedValue1, id, , ];
  const useCallback = react.useCallback;
  items7[5] = spring_spring.withSpring;
  items7[6] = obj;
  let c0;
  let c1;
  let c2;
  let c3;
  let c4;
  let c5;
  [tmp26, tmp27, tmp28, tmp29, tmp30, tmp31, tmp32] = items7;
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
      tmp2 = _undefined.get() === c3;
    }
    if (tmp2) {
      targetOriginY = _undefined2(originY.targetOriginY, c5, "animate-always");
    } else {
      targetOriginY = originY.targetOriginY;
    }
    size = { originY: targetOriginY, height: targetHeight, width: targetWidth };
    if (tmp2) {
      targetHeight = _undefined2(originY.targetHeight, c5, "animate-always");
    } else {
      targetHeight = originY.targetHeight;
    }
    if (tmp2) {
      targetWidth = _undefined2(originY.targetWidth, c5, "animate-always");
    } else {
      targetWidth = originY.targetWidth;
    }
    return { animations: size, initialValues: { originY: originY.currentOriginY, height: originY.currentHeight, width: originY.currentWidth } };
  }
  const items8 = [tmp27, tmp28, tmp29, tmp30, tmp31, tmp32];
  useSortableNativeTsx2.__closure = items8;
  useSortableNativeTsx2.__workletHash = 2616028836554;
  useSortableNativeTsx2.__initData = tmp26;
  const items9 = [id, sharedValue1, gestureState, isScrolling];
  const callback5 = useCallback(useSortableNativeTsx2, items9);
  const effect = obj7.useEffect(() => () => {
    unregisterItem(closure_1_0);
  }, []);
  const obj8 = { animatedWrapperProps: react.useMemo(() => ({ ref: animatedRef, style: animatedStyle, layout: callback5, onLayout: callback3 }), items10), itemProps: react.useMemo(() => ({ onLayout: callback4 }), items11) };
  items10 = [animatedRef, animatedStyle, callback5, callback3];
  items11 = [callback4];
  return obj8;
}
