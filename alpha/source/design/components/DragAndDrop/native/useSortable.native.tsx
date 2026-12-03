// Module ID: 14731
// Function ID: 14732
// Name: useSortable
// Dependencies: [19, 14732, 1657, 5683, 2]
// Exports: useSortable

// Module 14731 (useSortable)
import _mod1657 from "module_1657" /* 1657 */;
import SortableListContext from "SortableListContext" /* 14732 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

let tmp;
const spring_spring = tmp(5683);
const TRANSITION_PHYSICS = { mass: 0.5, damping: 80, stiffness: 320 };
let closure_4 = { code: "(function useSortableNativeTsx1(){let[sizeInitialized,disabled,dragDisabled,dragSource,id,dropTarget,dropPosition,itemLayout]=this.__closure;var _dragSource,_dropTarget$get,_dropTarget,_dropPosition,_target$state,_dragSource$get$heigh,_dragSource2;if(!sizeInitialized.get()||disabled||dragDisabled)return{opacity:disabled?0.7:1,height:'auto',top:0};const isDragSource=((_dragSource=dragSource)===null||_dragSource===void 0||(_dragSource=_dragSource.get())===null||_dragSource===void 0?void 0:_dragSource.id)===id;const target=(_dropTarget$get=(_dropTarget=dropTarget)===null||_dropTarget===void 0?void 0:_dropTarget.get())!==null&&_dropTarget$get!==void 0?_dropTarget$get:(_dropPosition=dropPosition)===null||_dropPosition===void 0?void 0:_dropPosition.get();const isDropTarget=(target===null||target===void 0?void 0:target.id)===id;const dropState=(_target$state=target===null||target===void 0?void 0:target.state)!==null&&_target$state!==void 0?_target$state:'self';const itemHeight=itemLayout.get().height;const dragSourceHeight=(_dragSource$get$heigh=(_dragSource2=dragSource)===null||_dragSource2===void 0||(_dragSource2=_dragSource2.get())===null||_dragSource2===void 0?void 0:_dragSource2.height)!==null&&_dragSource$get$heigh!==void 0?_dragSource$get$heigh:itemHeight;const collapse=isDragSource&&dropState!=='self';const grow=isDropTarget&&dropState!=='self'&&dropState!=='drop-into';const targetHeight=collapse?0:grow?itemHeight+dragSourceHeight:itemHeight;return{opacity:isDragSource?0:1,height:isDragSource||isDropTarget?targetHeight:itemHeight,top:grow&&dropState==='before'?dragSourceHeight:0};})" };
let closure_5 = { code: "(function useSortableNativeTsx2(values){let[gestureState,isScrolling,sharedId,id,withSpring,TRANSITION_PHYSICS]=this.__closure;var _gestureState,_isScrolling;const shouldAnimate=((_gestureState=gestureState)===null||_gestureState===void 0?void 0:_gestureState.get().mode)==='drag'&&((_isScrolling=isScrolling)===null||_isScrolling===void 0?void 0:_isScrolling.get())===false&&sharedId.get()===id;return{animations:{originY:shouldAnimate?withSpring(values.targetOriginY,TRANSITION_PHYSICS,'animate-always'):values.targetOriginY,height:shouldAnimate?withSpring(values.targetHeight,TRANSITION_PHYSICS,'animate-always'):values.targetHeight},initialValues:{originY:values.currentOriginY,height:values.currentHeight}};})" };
let size = size_mod;
let result = size.fileFinishedImporting("design/components/DragAndDrop/native/useSortable.native.tsx");

export { TRANSITION_PHYSICS };
export function useSortable(id) {
  let dragSource;
  let dropPosition;
  let dropTarget;
  let isScrolling;
  let items6;
  let tmp10;
  let tmp11;
  let tmp12;
  let tmp13;
  let tmp14;
  let tmp15;
  let tmp18;
  let tmp19;
  let tmp20;
  let tmp21;
  let tmp22;
  let tmp23;
  let tmp24;
  let tmp7;
  let tmp8;
  let tmp9;
  let closure_0 = id;
  let obj = arg1;
  if (arg1 === undefined) {
    obj = {};
  }
  dropPosition = undefined;
  let tmp = require;
  let tmp2 = dependencyMap;
  let obj2 = SortableListContext;
  const sortableListContext = obj2.useSortableListContext();
  const registerItem = sortableListContext.registerItem;
  const unregisterItem = sortableListContext.unregisterItem;
  const gestureState = sortableListContext.gestureState;
  ({ isScrolling, dropPosition } = sortableListContext);
  const disabled = obj.disabled;
  const dragDisabled = obj.dragDisabled;
  const recyclerKey = obj.recyclerKey;
  ({ dragSource, dropTarget } = sortableListContext);
  let obj3 = _mod1657;
  const sharedValue = obj3.useSharedValue(false);
  let obj4 = _mod1657;
  const sharedValue1 = obj4.useSharedValue(id);
  const obj5 = _mod1657;
  const sharedValue2 = obj5.useSharedValue({ top: 0, bottom: 0, left: 0, right: 0, height: 0, width: 0 });
  const items = [closure_4, sharedValue, disabled, dragDisabled, dragSource, id, dropTarget, dropPosition, sharedValue2];
  let c6;
  let c7;
  [tmp7, tmp8, tmp9, tmp10, tmp11, tmp12, tmp13, tmp14, tmp15] = items;
  function useSortableNativeTsx1() {
    let num3;
    let tmp16;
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
          let value4;
          const obj2 = c5;
          if (c5 != null) {
            value4 = obj2.get();
          }
          if (value4 == null) {
            let value5;
            const obj3 = c6;
            if (c6 != null) {
              value5 = obj3.get();
            }
            value4 = value5;
          }
          let id1;
          if (value4 != null) {
            id1 = value4.id;
          }
          let str;
          if (value4 != null) {
            str = value4.state;
          }
          if (str == null) {
            str = "self";
          }
          const height = _undefined2.get().height;
          let height1;
          if (c3 != null) {
            const value6 = obj.get();
            if (value6 != null) {
              height1 = value6.height;
            }
          }
          if (height1 == null) {
            height1 = height;
          }
          let num = 1;
          if (id === c4) {
            num = 0;
          }
          const obj4 = { opacity: num, height: tmp16, top: num3 };
          if (id === c4) {
            let num2;
            if (id !== c4) {
              let sum = height;
              if (tmp13 && "self" !== str && "drop-into" !== str) {
                sum = height + height1;
              }
              num2 = sum;
            } else {
              num2 = 0;
            }
            tmp16 = num2;
          } else {
            tmp16 = height;
          }
          num3 = 0;
          if (tmp13 && "self" !== str && "drop-into" !== str) {
            num3 = 0;
            if ("before" === str) {
              num3 = height1;
            }
          }
          return obj4;
        }
      }
    }
    let opacity = 1;
    if (c1) {
      opacity = 0.7;
    }
    return { opacity, height: "auto", top: 0 };
  }
  const items1 = [tmp8, tmp9, tmp10, tmp11, tmp12, tmp13, tmp14, tmp15];
  useSortableNativeTsx1.__closure = items1;
  useSortableNativeTsx1.__workletHash = 13191199423404;
  useSortableNativeTsx1.__initData = tmp7;
  const obj6 = _mod1657;
  const animatedStyle = obj6.useAnimatedStyle(useSortableNativeTsx1);
  const items2 = [id, sharedValue1, disabled, dragDisabled, recyclerKey, registerItem, unregisterItem, sharedValue, sharedValue2, gestureState, dropPosition];
  const callback = react.useCallback((nativeEvent) => {
    let mode;
    const layout = nativeEvent.nativeEvent.layout;
    if (gestureState != null) {
      mode = obj.get().mode;
    }
    let mode1;
    if (gestureState != null) {
      mode1 = obj.get().mode;
    }
    if (null != mode1) {
      if (null != layout) {
        let size1;
        const tmp4 = null != sharedValue1.get() && obj5.get() !== closure_0;
        if (tmp4) {
          unregisterItem(sharedValue1.get());
          const result = obj5.set(closure_0);
        }
        if ("drag" === mode) {
          size = sharedValue2.get();
          const obj4 = { top: layout.y, bottom: layout.y + size.height, left: layout.x, right: layout.x + size.width };
          const merged = Object.assign(size);
          size1 = obj4;
        } else {
          size1 = { top: layout.y, bottom: layout.y + layout.height, left: layout.x, right: layout.x + layout.width, height: null, width: null };
          ({ height: obj3.height, width: obj3.width } = layout);
        }
        const result1 = sharedValue.set(true);
        const result2 = sharedValue2.set(size1);
        let tmp20 = true === disabled;
        const tmp17 = registerItem;
        if (!tmp20) {
          tmp20 = true === dragDisabled;
        }
        tmp17(closure_0, size1, tmp20, recyclerKey);
      }
    } else {
      let value;
      const obj2 = dropPosition;
      if (dropPosition != null) {
        value = obj2.get();
      }
    }
  }, items2);
  const items3 = [closure_5, gestureState, isScrolling, sharedValue1, id, , ];
  const useCallback = react.useCallback;
  items3[5] = spring_spring.withSpring;
  items3[6] = obj;
  let c0;
  let c1;
  let c2;
  let c3;
  let c4;
  let c5;
  [tmp18, tmp19, tmp20, tmp21, tmp22, tmp23, tmp24] = items3;
  function useSortableNativeTsx2(originY) {
    let targetHeight;
    let targetOriginY;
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
    const obj3 = { originY: targetOriginY, height: targetHeight };
    if (tmp2) {
      targetHeight = _undefined2(originY.targetHeight, c5, "animate-always");
    } else {
      targetHeight = originY.targetHeight;
    }
    return { animations: obj3, initialValues: { originY: originY.currentOriginY, height: originY.currentHeight } };
  }
  const items4 = [tmp19, tmp20, tmp21, tmp22, tmp23, tmp24];
  useSortableNativeTsx2.__closure = items4;
  useSortableNativeTsx2.__workletHash = 5793199617865;
  useSortableNativeTsx2.__initData = tmp18;
  const items5 = [id, sharedValue1, gestureState, isScrolling];
  const callback1 = useCallback(useSortableNativeTsx2, items5);
  const effect = obj7.useEffect(() => () => {
    unregisterItem(closure_1_0);
  }, []);
  const obj8 = { animatedWrapperProps: react.useMemo(() => ({ style: animatedStyle, layout: callback1, onLayout }), items6) };
  items6 = [animatedStyle, callback1, callback];
  return obj8;
}
