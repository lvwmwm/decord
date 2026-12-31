// Module ID: 19546
// Function ID: 19547
// Name: useMainTabsChannelScreenStyles
// Dependencies: [19, 17, 5398, 575, 1662, 2]
// Exports: useMainTabsChannelScreenStyles

// Module 19546 (useMainTabsChannelScreenStyles)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import _mod1662 from "module_1662" /* 1662 */;
import react from "react" /* 19 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

let obj2;
const StyleSheet = react_native.StyleSheet;
let createStyles = createStyles_mod;
let obj = { elevation: obj2 };
obj2 = {};
createStyles = createStyles.createStyles;
const merged = Object.assign(StyleSheet.absoluteFillObject);
const merged1 = Object.assign(nativeDefault.shadows.SHADOW_LOW);
let closure_3 = createStyles(obj);
let closure_4 = { code: "(function useMainTabsChannelScreenStylesTsx1(){let[freezeValue,translateX,useZoomTransition,maxWidth,isCompletelyCovered,isDragging,workletElevationStyleShadowOpacity,workletElevationStyleElevation]=this.__closure;var _freezeValue,_isCompletelyCovered2;(_freezeValue=freezeValue)===null||_freezeValue===void 0||_freezeValue.get();const currentTranslateX=translateX.get();if(useZoomTransition){var _isCompletelyCovered;if(currentTranslateX>=maxWidth){return{transform:[{translateX:maxWidth}],shadowOpacity:0,elevation:0,opacity:0};}return{transform:[{translateX:0}],shadowOpacity:0,elevation:0,opacity:(_isCompletelyCovered=isCompletelyCovered)!==null&&_isCompletelyCovered!==void 0&&_isCompletelyCovered.get()?0:1};}const showBorder=isDragging.get()||currentTranslateX!==0&&currentTranslateX!==maxWidth;return{transform:[{translateX:currentTranslateX}],shadowOpacity:showBorder?workletElevationStyleShadowOpacity:0,elevation:showBorder?workletElevationStyleElevation:0,opacity:(_isCompletelyCovered2=isCompletelyCovered)!==null&&_isCompletelyCovered2!==void 0&&_isCompletelyCovered2.get()?0:1};})" };
const result = size.fileFinishedImporting("modules/main_tabs_v2/native/panels/useMainTabsChannelScreenStyles.tsx");

export function useMainTabsChannelScreenStyles(isDragging, translateX, maxWidth, arg3) {
  let elevation;
  let freezeValue;
  let isCompletelyCovered;
  let shadowOpacity;
  let tmp10;
  let tmp11;
  let tmp3;
  let tmp4;
  let tmp5;
  let tmp6;
  let tmp7;
  let tmp8;
  let tmp9;
  let obj = arg3;
  if (arg3 == null) {
    obj = {};
  }
  const useZoomTransition = obj.useZoomTransition;
  let tmp = undefined !== useZoomTransition;
  ({ isCompletelyCovered, freezeValue } = obj);
  if (tmp) {
    tmp = useZoomTransition;
  }
  const tmp2 = closure_3();
  let closure_0 = tmp2;
  ({ elevation, shadowOpacity } = tmp2.elevation);
  let obj2 = _mod1662;
  let items = [closure_4, freezeValue, translateX, tmp, maxWidth, isCompletelyCovered, isDragging, shadowOpacity, elevation];
  let c0;
  let c1;
  let c2;
  let c3;
  let c4;
  let c5;
  let c6;
  let c7;
  [tmp3, tmp4, tmp5, tmp6, tmp7, tmp8, tmp9, tmp10, tmp11] = items;
  function useMainTabsChannelScreenStylesTsx1() {
    let items;
    let items1;
    let items2;
    let num2;
    let num3;
    let num4;
    let num5;
    const obj = c0;
    if (c0 != null) {
      const value = obj.get();
    }
    const value5 = _undefined.get();
    const tmp3 = c2;
    if (tmp3) {
      let obj5;
      if (value5 >= c3) {
        const obj2 = { transform: items, shadowOpacity: 0, elevation: 0, opacity: 0 };
        items = [{ translateX: tmp9 }];
        obj5 = obj2;
        const obj3 = { translateX: tmp9 };
      } else {
        obj5 = { transform: items1, shadowOpacity: 0, elevation: 0, opacity: num5 };
        items1 = [{ translateX: 0 }];
        let value6;
        const obj6 = c4;
        if (c4 != null) {
          value6 = obj6.get();
        }
        num5 = 1;
        if (value6) {
          num5 = 0;
        }
      }
      return obj5;
    } else {
      let value7 = _undefined2.get();
      if (!value7) {
        value7 = 0 !== value5 && value5 !== c3;
        const tmp6 = 0 !== value5 && value5 !== c3;
      }
      const obj7 = { transform: items2, shadowOpacity: num2, elevation: num3, opacity: num4 };
      items2 = [{ translateX: value5 }];
      num2 = 0;
      const obj8 = { translateX: value5 };
      if (value7) {
        num2 = c6;
      }
      num3 = 0;
      if (value7) {
        num3 = c7;
      }
      let value8;
      const obj4 = c4;
      if (c4 != null) {
        value8 = obj4.get();
      }
      num4 = 1;
      if (value8) {
        num4 = 0;
      }
      return obj7;
    }
  }
  let items1 = [tmp4, tmp5, tmp6, tmp7, tmp8, tmp9, tmp10, tmp11];
  useMainTabsChannelScreenStylesTsx1.__closure = items1;
  useMainTabsChannelScreenStylesTsx1.__workletHash = 2097010684028;
  useMainTabsChannelScreenStylesTsx1.__initData = tmp3;
  const animatedStyle = obj2.useAnimatedStyle(useMainTabsChannelScreenStylesTsx1);
  let items2 = [tmp2, animatedStyle];
  return react.useMemo(() => {
    const items = [elevation.elevation, animatedStyle];
    return items;
  }, items2);
}
