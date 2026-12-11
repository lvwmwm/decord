// Module ID: 15016
// Function ID: 15017
// Name: SortableDragPreview
// Dependencies: [19, 21, 15007, 1659, 5773, 1712, 2]
// Exports: SortableDragPreview

// Module 15016 (SortableDragPreview)
import Fragment from "Fragment" /* 21 */;
import _mod1659 from "module_1659" /* 1659 */;
import _mod1712 from "module_1712" /* 1712 */;
import spring_spring from "spring/spring" /* 5773 */;
import SortableListContext from "SortableListContext" /* 15007 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

const _modDef1659 = _mod1659;
let _Math, _Math2, _Math3, _Math4, _Math5, _Math6, bound, bound1, bound2, diff, diff1, height, num, num10, num2, num3, num4, num5, num6, num7, num8, num9, obj3, obj4, obj5, obj6, rect, set, size1, size2, str, str2, str3, str4, str5, str6, tmp2, tmp21, tmp22, tmp23, tmp24, tmp25, tmp26, tmp3, tmp30, tmp31, tmp32, tmp33, tmp34, tmp35, tmp36, tmp37, top2, value, value1, value2, width;

const jsx = Fragment.jsx;
let closure_4 = { mass: 0.5, damping: 80, stiffness: 320 };
let closure_5 = { mass: 0.5, damping: 500, stiffness: 200 };
let closure_6 = { code: "(function SortableDragPreviewNativeTsx1(finished){let[scheduleOnRN,handleGestureEndCleanup]=this.__closure;if(finished){scheduleOnRN(handleGestureEndCleanup);}})" };
let closure_7 = { code: "(function SortableDragPreviewNativeTsx2(){let[gestureState,dragRegion,dragSource,dropTarget,lastLayout,scrollPosition,gap,withSpring,DRAG_SPRING_PHYSICS,_worklet_13847044292604_init_data,scheduleOnRN,handleGestureEndCleanup,OPACITY_SPRING_PHYSICS]=this.__closure;var _gestureState2,_dragRegion2,_dragSource$get,_dragSource2,_dropTarget$get,_dropTarget2;const _gestureState=(_gestureState2=gestureState)===null||_gestureState2===void 0?void 0:_gestureState2.get();const _dragRegion=(_dragRegion2=dragRegion)===null||_dragRegion2===void 0?void 0:_dragRegion2.get();const _dragSource=(_dragSource$get=(_dragSource2=dragSource)===null||_dragSource2===void 0?void 0:_dragSource2.get())!==null&&_dragSource$get!==void 0?_dragSource$get:null;const _dropTarget=(_dropTarget$get=(_dropTarget2=dropTarget)===null||_dropTarget2===void 0?void 0:_dropTarget2.get())!==null&&_dropTarget$get!==void 0?_dropTarget$get:null;if(_gestureState==null||_dragRegion==null)return{display:'none'};let top;let left;let opacity=1;const isDropping=_gestureState.mode==null||_gestureState.mode==='cancel';if(_dragSource==null||_dropTarget==null){top=lastLayout.get().top;left=lastLayout.get().left;opacity=_dropTarget==null?0:1;}else if(isDropping){var _scrollPosition$get,_scrollPosition;const sourceIsAbove=_dragSource.id!==_dropTarget.id&&_dragSource.top<_dropTarget.top;top=_dropTarget.top-((_scrollPosition$get=(_scrollPosition=scrollPosition)===null||_scrollPosition===void 0?void 0:_scrollPosition.get())!==null&&_scrollPosition$get!==void 0?_scrollPosition$get:0)-(sourceIsAbove?_dragSource.height:0)+(_dropTarget.state==='after'?_dropTarget.height:_dropTarget.state==='before'&&sourceIsAbove?-1*gap:0);top=Math.max(top,0);left=_dropTarget.left;left=Math.max(Math.min(left,_dragRegion.right-_dragSource.width),0);}else{top=_gestureState.absoluteY-_dragRegion.top-_dragSource.overPercentageY*_dragSource.height;top=Math.max(top,0);left=_gestureState.absoluteX-_dragRegion.left-_dragSource.overPercentageX*_dragSource.width;left=Math.max(Math.min(left,_dragRegion.right-_dragSource.width),0);}const prevLayout=lastLayout.get();if(prevLayout.top!==top||prevLayout.left!==left||_dragSource!=null&&prevLayout.height!==_dragSource.height||_dragSource!=null&&prevLayout.width!==_dragSource.width){var _dragSource$height,_dragSource$width;lastLayout.set({top:top,left:left,height:(_dragSource$height=_dragSource===null||_dragSource===void 0?void 0:_dragSource.height)!==null&&_dragSource$height!==void 0?_dragSource$height:prevLayout.height,width:(_dragSource$width=_dragSource===null||_dragSource===void 0?void 0:_dragSource.width)!==null&&_dragSource$width!==void 0?_dragSource$width:prevLayout.width});}const isAnimatingDrop=isDropping&&_dragSource!=null&&_dropTarget!=null;return{position:'absolute',top:isAnimatingDrop?withSpring(top,DRAG_SPRING_PHYSICS,'animate-always',function SortableDragPreviewNativeTsx1Factory([_worklet_13847044292604_init_data,scheduleOnRN,handleGestureEndCleanup]){const SortableDragPreviewNativeTsx1=function(finished){if(finished){scheduleOnRN(handleGestureEndCleanup);}};SortableDragPreviewNativeTsx1.__closure=[scheduleOnRN,handleGestureEndCleanup];SortableDragPreviewNativeTsx1.__workletHash=13847044292604;SortableDragPreviewNativeTsx1.__initData=_worklet_13847044292604_init_data;return SortableDragPreviewNativeTsx1;}([_worklet_13847044292604_init_data,scheduleOnRN,handleGestureEndCleanup])):top,left:isAnimatingDrop?withSpring(left,DRAG_SPRING_PHYSICS,'animate-always'):left,height:lastLayout.get().height,width:lastLayout.get().width,opacity:opacity===0?0:withSpring(opacity,OPACITY_SPRING_PHYSICS,'animate-always'),pointerEvents:'none'};})" };
let size = size_mod;
let result = size.fileFinishedImporting("design/components/DragAndDrop/native/SortableDragPreview.native.tsx");

export function SortableDragPreview(children) {
  let dragRegion;
  let dragSource;
  let dropTarget;
  let gap;
  let gestureState;
  let handleGestureEndCleanup;
  let scrollPosition;
  let tmp10;
  let tmp11;
  let tmp12;
  let tmp13;
  let tmp14;
  let tmp15;
  let tmp16;
  let tmp17;
  let tmp18;
  let tmp5;
  let tmp6;
  let tmp7;
  let tmp8;
  let tmp9;
  children = children.children;
  let tmp = dependencyMap;
  let obj = SortableListContext;
  const sortableListContext = obj.useSortableListContext();
  ({ gap, gestureState, dragRegion, dragSource, dropTarget, scrollPosition, handleGestureEndCleanup } = sortableListContext);
  let obj2 = _mod1659;
  const sharedValue = obj2.useSharedValue({ top: 0, left: 0, height: 0, width: 0 });
  let tmp4 = _mod1659;
  let items = [closure_7, gestureState, dragRegion, dragSource, dropTarget, sharedValue, scrollPosition, gap, , , , , , ];
  const useAnimatedStyle = tmp4.useAnimatedStyle;
  items[8] = spring_spring.withSpring;
  items[9] = closure_4;
  items[10] = closure_6;
  items[11] = _mod1712.scheduleOnRN;
  items[12] = handleGestureEndCleanup;
  items[13] = closure_5;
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
  [tmp5, tmp6, tmp7, tmp8, tmp9, tmp10, tmp11, tmp12, tmp13, tmp14, tmp15, tmp16, tmp17, tmp18] = items;
  class SortableDragPreviewNativeTsx2 {
    constructor() {
      obj = closure_0;
      value = undefined;
      if (closure_0 != null) {
        value = obj.get();
      }
      obj2 = closure_1;
      if (closure_1 != null) {
        rect = obj2.get();
      }
      obj3 = closure_2;
      value1 = undefined;
      if (closure_2 != null) {
        value1 = obj3.get();
      }
      if (value1 == null) {
        value1 = null;
      }
      obj4 = closure_3;
      value2 = undefined;
      if (closure_3 != null) {
        value2 = obj4.get();
      }
      if (value2 == null) {
        value2 = null;
      }
      if (null != value) {
        if (null != rect) {
          tmp4 = null == value.mode;
          if (!tmp4) {
            str = "cancel";
            tmp4 = "cancel" === value.mode;
          }
          if (null != value1) {
            if (null != value2) {
              if (tmp4) {
                tmp9 = value1.id !== value2.id && value1.top < value2.top;
                obj5 = closure_5;
                num3 = undefined;
                top = value2.top;
                if (closure_5 != null) {
                  num3 = obj5.get();
                }
                if (num3 == null) {
                  num3 = 0;
                }
                num4 = 0;
                num5 = 0;
                diff = top - num3;
                if (tmp9) {
                  num5 = value1.height;
                }
                str2 = "after";
                diff1 = diff - num5;
                if ("after" === value2.state) {
                  num6 = value2.height;
                } else {
                  str3 = "before";
                  num6 = 0;
                  if ("before" === value2.state) {
                    num6 = 0;
                    if (tmp9) {
                      tmp12 = closure_6;
                      num7 = -1;
                      num6 = -1 * closure_6;
                    }
                  }
                }
                tmp13 = globalThis;
                _Math4 = Math;
                bound = Math.max(diff1 + num6, 0);
                _Math5 = Math;
                _Math6 = Math;
                bound1 = Math.max(Math.min(value2.left, rect.right - value1.width), 0);
                num2 = 1;
              } else {
                tmp5 = globalThis;
                _Math = Math;
                num = 0;
                _Math2 = Math;
                _Math3 = Math;
                bound2 = Math.max(value.absoluteY - rect.top - value1.overPercentageY * value1.height, 0);
                bound1 = Math.max(Math.min(value.absoluteX - rect.left - value1.overPercentageX * value1.width, rect.right - value1.width), 0);
                num2 = 1;
                bound = bound2;
              }
            }
            obj6 = closure_4;
            size = closure_4.get();
            tmp15 = size.top !== bound || size.left !== bound1;
            if (!tmp15) {
              tmp16 = null != value1 && size.height !== value1.height;
              tmp15 = tmp16;
            }
            if (!tmp15) {
              tmp17 = null != value1 && size.width !== value1.width;
              tmp15 = tmp17;
            }
            if (tmp15) {
              size1 = { top: null, left: null, height: null, width: null };
              size1.top = bound;
              size1.left = bound1;
              height = undefined;
              set = obj6.set;
              if (value1 != null) {
                height = value1.height;
              }
              if (height == null) {
                height = size.height;
              }
              size1.height = height;
              width = undefined;
              if (value1 != null) {
                width = value1.width;
              }
              if (width == null) {
                width = size.width;
              }
              size1.width = width;
              result = set(size1);
            }
            if (tmp4) {
              tmp4 = null != value1;
            }
            if (tmp4) {
              tmp4 = null != value2;
            }
            tmp21 = bound;
            if (tmp4) {
              tmp22 = closure_8;
              tmp23 = closure_9;
              items = [, , ];
              items[0] = closure_9;
              tmp24 = closure_10;
              items[1] = closure_10;
              tmp25 = closure_11;
              items[2] = closure_11;
              tmp26 = items;
              [tmp27, tmp28, tmp29] = items;
              class SortableDragPreviewNativeTsx1 {
                constructor(arg0) {
                  tmp = children;
                  if (tmp) {
                    tmp2 = closure_0;
                    tmp3 = closure_1;
                    tmp4 = closure_0(closure_1);
                  }
                  return;
                }
              }
              items1 = [, ];
              items1[0] = tmp28;
              items1[1] = tmp29;
              SortableDragPreviewNativeTsx1.__closure = items1;
              num9 = 13847044292604;
              SortableDragPreviewNativeTsx1.__workletHash = 13847044292604;
              SortableDragPreviewNativeTsx1.__initData = tmp27;
              str4 = "animate-always";
              tmp30 = bound;
              tmp31 = tmp22;
              tmp32 = SortableDragPreviewNativeTsx1;
              tmp21 = closure_7(bound, tmp22, "animate-always", SortableDragPreviewNativeTsx1);
            }
            size2 = { position: "absolute", top: null, left: null, height: null, width: null, opacity: null, pointerEvents: "none" };
            size2.top = tmp21;
            tmp33 = bound1;
            if (tmp4) {
              tmp34 = closure_7;
              tmp35 = closure_8;
              str5 = "animate-always";
              tmp33 = closure_7(bound1, closure_8, "animate-always");
            }
            size2.left = tmp33;
            size2.height = obj6.get().height;
            size2.width = obj6.get().width;
            num10 = 0;
            if (0 !== num2) {
              tmp36 = closure_7;
              tmp37 = closure_12;
              str6 = "animate-always";
              num10 = closure_7(num2, closure_12, "animate-always");
            }
            size2.opacity = num10;
            return size2;
          }
          tmp14 = closure_4;
          top2 = closure_4.get().top;
          num8 = 1;
          left = closure_4.get().left;
          if (null == value2) {
            num8 = 0;
          }
          num2 = num8;
          bound1 = left;
        }
      }
      return { display: "none" };
    }
  }
  let items1 = [tmp6, tmp7, tmp8, tmp9, tmp10, tmp11, tmp12, tmp13, tmp14, tmp15, tmp16, tmp17, tmp18];
  SortableDragPreviewNativeTsx2.__closure = items1;
  SortableDragPreviewNativeTsx2.__workletHash = 13755998548208;
  SortableDragPreviewNativeTsx2.__initData = tmp5;
  const style = useAnimatedStyle(SortableDragPreviewNativeTsx2);
  return jsx(_modDef1659.View, { style, "aria-hidden": true, children });
}
