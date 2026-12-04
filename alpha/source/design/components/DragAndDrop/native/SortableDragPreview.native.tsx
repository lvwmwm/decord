// Module ID: 14807
// Function ID: 14808
// Name: SortableDragPreview
// Dependencies: [19, 21, 14799, 1658, 5747, 1711, 2]
// Exports: SortableDragPreview

// Module 14807 (SortableDragPreview)
import Fragment from "Fragment" /* 21 */;
import _mod1658 from "module_1658" /* 1658 */;
import _mod1711 from "module_1711" /* 1711 */;
import spring_spring from "spring/spring" /* 5747 */;
import SortableListContext from "SortableListContext" /* 14799 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

const _modDef1658 = _mod1658;
let _Math, _Math2, bound, bound1, diff, diff1, merged, num, num2, num3, num4, num5, num6, obj1, obj3, obj4, obj5, obj6, rect, size1, size2, str, str2, str3, str4, sum, tmp17, tmp18, tmp2, tmp22, tmp23, tmp24, tmp25, tmp26, tmp27, tmp28, tmp29, tmp3, tmp31, tmp4, value, value1, value2;

const jsx = Fragment.jsx;
let closure_4 = { mass: 0.5, damping: 80, stiffness: 320 };
let closure_5 = { code: "(function SortableDragPreviewNativeTsx1(finished){let[scheduleOnRN,handleGestureEndCleanup]=this.__closure;if(finished){scheduleOnRN(handleGestureEndCleanup);}})" };
let closure_6 = { code: "(function SortableDragPreviewNativeTsx2(){let[gestureState,dragRegion,dragSource,dropPosition,lastLayout,scrollPosition,withSpring,DRAG_SPRING_PHYSICS,_worklet_13847044292604_init_data,scheduleOnRN,handleGestureEndCleanup]=this.__closure;var _gestureState2,_dragRegion2,_dragSource$get,_dragSource2,_dropPosition$get,_dropPosition2;const _gestureState=(_gestureState2=gestureState)===null||_gestureState2===void 0?void 0:_gestureState2.get();const _dragRegion=(_dragRegion2=dragRegion)===null||_dragRegion2===void 0?void 0:_dragRegion2.get();const _dragSource=(_dragSource$get=(_dragSource2=dragSource)===null||_dragSource2===void 0?void 0:_dragSource2.get())!==null&&_dragSource$get!==void 0?_dragSource$get:null;const _dropPosition=(_dropPosition$get=(_dropPosition2=dropPosition)===null||_dropPosition2===void 0?void 0:_dropPosition2.get())!==null&&_dropPosition$get!==void 0?_dropPosition$get:null;if(_gestureState==null||_dragRegion==null)return{display:'none'};if(_dragSource==null||_dropPosition==null){return{position:'absolute',...lastLayout.get(),opacity:0,pointerEvents:'none'};}let top;let left;const isDropping=_gestureState.mode==null;if(isDropping){var _scrollPosition$get,_scrollPosition;const sourceIsAbove=_dragSource.id!==_dropPosition.id&&_dragSource.top<_dropPosition.top;top=_dropPosition.top-((_scrollPosition$get=(_scrollPosition=scrollPosition)===null||_scrollPosition===void 0?void 0:_scrollPosition.get())!==null&&_scrollPosition$get!==void 0?_scrollPosition$get:0)-(sourceIsAbove?_dragSource.height:0)+(_dropPosition.state==='after'?_dropPosition.height:0);left=_dropPosition.left;}else{top=_gestureState.absoluteY-_dragRegion.top-_dragSource.overPercentageY*_dragSource.height;left=_gestureState.absoluteX-_dragRegion.left-_dragSource.overPercentageX*_dragSource.width;}top=Math.max(top,0);left=Math.max(left,0);const prevLayout=lastLayout.get();if(prevLayout.top!==top||prevLayout.left!==left||prevLayout.height!==_dragSource.height||prevLayout.width!==_dragSource.width){lastLayout.set({top:top,left:left,height:_dragSource.height,width:_dragSource.width});}return{position:'absolute',top:isDropping?withSpring(top,DRAG_SPRING_PHYSICS,'animate-always',function SortableDragPreviewNativeTsx1Factory([_worklet_13847044292604_init_data,scheduleOnRN,handleGestureEndCleanup]){const SortableDragPreviewNativeTsx1=function(finished){if(finished){scheduleOnRN(handleGestureEndCleanup);}};SortableDragPreviewNativeTsx1.__closure=[scheduleOnRN,handleGestureEndCleanup];SortableDragPreviewNativeTsx1.__workletHash=13847044292604;SortableDragPreviewNativeTsx1.__initData=_worklet_13847044292604_init_data;return SortableDragPreviewNativeTsx1;}([_worklet_13847044292604_init_data,scheduleOnRN,handleGestureEndCleanup])):top,left:isDropping?withSpring(left,DRAG_SPRING_PHYSICS,'animate-always'):left,height:_dragSource.height,width:_dragSource.width,opacity:1,pointerEvents:'none'};})" };
let size = size_mod;
let result = size.fileFinishedImporting("design/components/DragAndDrop/native/SortableDragPreview.native.tsx");

export function SortableDragPreview(children) {
  let dragRegion;
  let dragSource;
  let dropPosition;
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
  let tmp5;
  let tmp6;
  let tmp7;
  let tmp8;
  let tmp9;
  children = children.children;
  let tmp = dependencyMap;
  let obj = SortableListContext;
  const sortableListContext = obj.useSortableListContext();
  ({ gestureState, dragRegion, dragSource, dropPosition, scrollPosition, handleGestureEndCleanup } = sortableListContext);
  let obj2 = _mod1658;
  const sharedValue = obj2.useSharedValue({ top: 0, left: 0, height: 0, width: 0 });
  let items = [closure_6, gestureState, dragRegion, dragSource, dropPosition, sharedValue, scrollPosition, , , , , ];
  const useAnimatedStyle = _mod1658.useAnimatedStyle;
  items[7] = spring_spring.withSpring;
  items[8] = closure_4;
  items[9] = closure_5;
  items[10] = _mod1711.scheduleOnRN;
  items[11] = handleGestureEndCleanup;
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
  [tmp5, tmp6, tmp7, tmp8, tmp9, tmp10, tmp11, tmp12, tmp13, tmp14, tmp15, tmp16] = items;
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
          if (null != value1) {
            if (null != value2) {
              tmp31 = null == value.mode;
              if (tmp31) {
                tmp5 = value1.id !== value2.id && value1.top < value2.top;
                obj5 = closure_5;
                num = undefined;
                top = value2.top;
                if (closure_5 != null) {
                  num = obj5.get();
                }
                if (num == null) {
                  num = 0;
                }
                num2 = 0;
                diff = top - num;
                if (tmp5) {
                  num2 = value1.height;
                }
                str = "after";
                num3 = 0;
                diff1 = diff - num2;
                if ("after" === value2.state) {
                  num3 = value2.height;
                }
                sum = diff1 + num3;
                left = value2.left;
              } else {
                sum = value.absoluteY - rect.top - value1.overPercentageY * value1.height;
                left = value.absoluteX - rect.left - value1.overPercentageX * value1.width;
              }
              tmp8 = globalThis;
              _Math = Math;
              num4 = 0;
              bound = Math.max(sum, 0);
              _Math2 = Math;
              bound1 = Math.max(left, 0);
              obj6 = closure_4;
              size = closure_4.get();
              tmp11 = size.top === bound && size.left === bound1 && size.height === value1.height && size.width === value1.width;
              if (!tmp11) {
                size1 = { top: null, left: null, height: null, width: null };
                size1.top = bound;
                size1.left = bound1;
                ({ height: obj7.height, width: obj7.width } = value1);
                result = obj6.set(size1);
              }
              tmp13 = bound;
              if (tmp31) {
                tmp14 = closure_7;
                tmp15 = closure_8;
                items = [, , ];
                items[0] = closure_8;
                tmp16 = closure_9;
                items[1] = closure_9;
                tmp17 = closure_10;
                items[2] = closure_10;
                tmp18 = items;
                [tmp19, tmp20, tmp21] = items;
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
                items1[0] = tmp20;
                items1[1] = tmp21;
                SortableDragPreviewNativeTsx1.__closure = items1;
                num5 = 13847044292604;
                SortableDragPreviewNativeTsx1.__workletHash = 13847044292604;
                SortableDragPreviewNativeTsx1.__initData = tmp19;
                str2 = "animate-always";
                tmp22 = bound;
                tmp23 = tmp14;
                tmp24 = SortableDragPreviewNativeTsx1;
                tmp13 = closure_6(bound, tmp14, "animate-always", SortableDragPreviewNativeTsx1);
              }
              size2 = { position: "absolute", top: null, left: null, height: null, width: null, opacity: 1, pointerEvents: "none" };
              size2.top = tmp13;
              tmp25 = bound1;
              if (tmp31) {
                tmp26 = closure_6;
                tmp27 = closure_7;
                str3 = "animate-always";
                tmp25 = closure_6(bound1, closure_7, "animate-always");
              }
              size2.left = tmp25;
              ({ height: obj8.height, width: obj8.width } = value1);
              return size2;
            }
          }
          obj1 = { position: "absolute" };
          tmp28 = closure_4;
          tmp29 = obj1;
          merged = Object.assign(closure_4.get());
          num6 = 0;
          obj1.opacity = 0;
          str4 = "none";
          obj1.pointerEvents = "none";
          return obj1;
        }
      }
      return { display: "none" };
    }
  }
  let items1 = [tmp6, tmp7, tmp8, tmp9, tmp10, tmp11, tmp12, tmp13, tmp14, tmp15, tmp16];
  SortableDragPreviewNativeTsx2.__closure = items1;
  SortableDragPreviewNativeTsx2.__workletHash = 14787216062451;
  SortableDragPreviewNativeTsx2.__initData = tmp5;
  const style = useAnimatedStyle(SortableDragPreviewNativeTsx2);
  return jsx(_modDef1658.View, { style, children });
}
