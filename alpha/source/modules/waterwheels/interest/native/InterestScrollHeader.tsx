// Module ID: 18494
// Function ID: 18495
// Name: InterestScrollHeader
// Dependencies: [19, 17, 21, 5189, 1658, 1711, 575, 5711, 2]
// Exports: InterestCompactTitle, interestHeaderElevation, useInterestScrollHeader

// Module 18494 (InterestScrollHeader)
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import nativeDefault from "native" /* 575 */;
import _mod1658 from "module_1658" /* 1658 */;
import _mod1711 from "module_1711" /* 1711 */;
import react from "react" /* 19 */;
import createStyles from "createStyles" /* 5189 */;
import size from "module_2" /* 2 */;

const _modDef1658 = _mod1658;
let max, min, tmp2, value, y;

let tmp3;
let tmp4;
let View = react_native.View;
const jsx = Fragment.jsx;
let closure_5 = createStyles.createStyles({ title: { flex: 1, alignItems: "center", justifyContent: "center", minWidth: 0 }, normal: { maxWidth: "100%" } });
let closure_6 = { code: "(function InterestScrollHeaderTsx1(event){let[scrollY,viewportScrollGeneration,onViewportScroll,scheduleOnRN]=this.__closure;var _viewportScrollGenera,_viewportScrollGenera2;const offset=event.contentOffset.y;scrollY.set(offset);const generation=(_viewportScrollGenera=(_viewportScrollGenera2=viewportScrollGeneration)===null||_viewportScrollGenera2===void 0?void 0:_viewportScrollGenera2.get())!==null&&_viewportScrollGenera!==void 0?_viewportScrollGenera:0;if(onViewportScroll!=null){scheduleOnRN(onViewportScroll,offset,event.layoutMeasurement.height,generation);}})" };
let items = [{ code: "(function interestHeaderElevation_InterestScrollHeaderTsx2(scrollOffset,collapseOffset){let[tokens]=this.__closure;const progress=Math.max(0,Math.min(1,(scrollOffset-collapseOffset-tokens.space.PX_16)/tokens.space.PX_48));return progress*progress*(3-2*progress);})" }, nativeDefault];
let c0;
[tmp3, tmp4] = items;
function interestHeaderElevation(arg0, arg1) {
  const bound = Math.max(0, Math.min(1, (arg0 - arg1 - _undefined.space.PX_16) / _undefined.space.PX_48));
  return bound * bound * (3 - 2 * bound);
}
let items1 = [tmp4];
interestHeaderElevation.__closure = items1;
interestHeaderElevation.__workletHash = 4728423726260;
interestHeaderElevation.__initData = tmp3;
let closure_7 = { code: "(function InterestScrollHeaderTsx3(){let[scrollY,collapseOffset]=this.__closure;return{opacity:Math.max(0,Math.min(1,(scrollY.get()-Math.max(0,collapseOffset-64))/64))};})" };
let result = size.fileFinishedImporting("modules/waterwheels/interest/native/InterestScrollHeader.tsx");

export function useInterestScrollHeader(onScroll, sharedValue) {
  let tmp3;
  let tmp4;
  let tmp5;
  let tmp6;
  let tmp7;
  let obj = _mod1658;
  sharedValue = obj.useSharedValue(0);
  const items = [closure_6, sharedValue, sharedValue, onScroll, ];
  const useAnimatedScrollHandler = _mod1658.useAnimatedScrollHandler;
  items[4] = _mod1711.scheduleOnRN;
  let c0;
  let c1;
  let c2;
  let c3;
  [tmp3, tmp4, tmp5, tmp6, tmp7] = items;
  class InterestScrollHeaderTsx1 {
    constructor(arg0) {
      y = onScroll.contentOffset.y;
      result = closure_0.set(y);
      obj = closure_1;
      num = undefined;
      if (closure_1 != null) {
        num = obj.get();
      }
      if (num == null) {
        num = 0;
      }
      tmp2 = closure_2;
      if (null != closure_2) {
        tmp3 = closure_3;
        tmp4 = tmp2;
        tmp5 = y;
        tmp6 = num;
        tmp7 = closure_3(tmp2, y, onScroll.layoutMeasurement.height, num);
      }
      return;
    }
  }
  const items1 = [tmp4, tmp5, tmp6, tmp7];
  InterestScrollHeaderTsx1.__closure = items1;
  InterestScrollHeaderTsx1.__workletHash = 7989151804106;
  InterestScrollHeaderTsx1.__initData = tmp3;
  const obj2 = { scrollY: sharedValue, onScroll: useAnimatedScrollHandler(InterestScrollHeaderTsx1) };
  return obj2;
}
export { interestHeaderElevation };
export function InterestCompactTitle(collapseOffset) {
  let scrollY;
  let title;
  let tmp4;
  let tmp5;
  let tmp6;
  let num = collapseOffset.collapseOffset;
  ({ title, scrollY } = collapseOffset);
  if (num === undefined) {
    num = 160;
  }
  const tmp = closure_5();
  let obj = _mod1658;
  const items = [closure_7, scrollY, num];
  let c0;
  let c1;
  [tmp4, tmp5, tmp6] = items;
  class InterestScrollHeaderTsx3 {
    constructor() {
      obj = { opacity: null };
      max = Math.max;
      min = Math.min;
      value = closure_0.get();
      obj.opacity = max(0, min(1, (value - Math.max(0, closure_1 - 64)) / 64));
      return obj;
    }
  }
  const items1 = [tmp5, tmp6];
  InterestScrollHeaderTsx3.__closure = items1;
  InterestScrollHeaderTsx3.__workletHash = 14684811456024;
  InterestScrollHeaderTsx3.__initData = tmp4;
  const animatedStyle = obj.useAnimatedStyle(InterestScrollHeaderTsx3);
  const items2 = [tmp.normal, animatedStyle];
  View = _modDef1658.View;
  return <View style={tmp.title} collapsable={false}>{null}</View>;
}
