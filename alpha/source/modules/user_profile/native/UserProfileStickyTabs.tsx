// Module ID: 16553
// Function ID: 16554
// Name: UserProfileStickyTabs
// Dependencies: [32, 19, 17, 21, 5204, 575, 5264, 8742, 14739, 1659, 8825, 5790, 15885, 9234, 13573, 2]

// Module 16553 (UserProfileStickyTabs)
import nativeDefault from "native" /* 575 */;
import _modDef1659 from "module_1659" /* 1659 */;
import ChatInputUtils from "ChatInputUtils" /* 5790 */;
import useMeasuredLayoutDefault from "useMeasuredLayout" /* 8825 */;
import UserProfileTabPagesDefault from "UserProfileTabPages" /* 15885 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5204 */;
import size from "module_2" /* 2 */;

let hasOwnProperty;
let metroImportAll;
let metroImportDefault;
let metroRequire;
let obj2;
({ StyleSheet: hasOwnProperty, View: metroRequire } = react_native);
({ jsx: metroImportDefault, jsxs: metroImportAll } = Fragment);
let obj = { stickyTabs: obj2 };
obj2 = { zIndex: 1, paddingTop: nativeDefault.space.PX_12 };
let closure_9 = createStyles.createStyles(obj);
let closure_10 = { code: "(function UserProfileStickyTabsTsx1(){let[stickyTranslateY]=this.__closure;return{transform:[{translateY:stickyTranslateY.get()}]};})" };
let closure_11 = { code: "(function UserProfileStickyTabsTsx2(){let[stickyTranslateY]=this.__closure;return{opacity:stickyTranslateY.get()>0?1:0};})" };
let closure_12 = { code: "(function UserProfileStickyTabsTsx3(){let[tabsState]=this.__closure;return tabsState.visiblePageRange.get();})" };
let closure_13 = { code: "(function UserProfileStickyTabsTsx4(range){let[visiblePageRange]=this.__closure;var _visiblePageRange;return(_visiblePageRange=visiblePageRange)===null||_visiblePageRange===void 0?void 0:_visiblePageRange.set(range);})" };
const memoResult = react.memo(function UserProfileStickyTabs(onPageChange) {
  let hasCustomProfileTheme;
  let initialIndex;
  let items;
  let items11;
  let items12;
  let items13;
  let items14;
  let items2;
  let onLayout;
  let onStickyTabsLayout;
  let pageHeights;
  let primaryColor;
  let ref;
  let scrollPosition;
  let scrollViewRef;
  let secondaryColor;
  let str;
  let style;
  let theme;
  let tmp10;
  let tmp12;
  let tmp13;
  let tmp21;
  let tmp22;
  let tmp23;
  let tmp24;
  let tmp9;
  let visiblePageRange;
  onPageChange = onPageChange.onPageChange;
  const stickyTranslateY = onPageChange.stickyTranslateY;
  ({ items, initialIndex, hasCustomProfileTheme, scrollPosition, scrollViewRef, onStickyTabsLayout, style, visiblePageRange } = onPageChange);
  const tmp = closure_9();
  let obj = onPageChange(5264);
  const themeContext = obj.useThemeContext();
  ({ primaryColor, secondaryColor, theme } = themeContext);
  const obj2 = onPageChange(8742);
  const gradientFallbackBackground = obj2.useUserProfileColors({ theme, primaryColor, secondaryColor }).gradientFallbackBackground;
  onPageChange(14739);
  let tmp8 = gradientFallbackBackground;
  const tmp6 = _slicedToArray;
  if (null != primaryColor) {
    tmp8 = gradientFallbackBackground;
    if (null != secondaryColor) {
      tmp8 = tmp7;
    }
  }
  const items1 = [closure_10, stickyTranslateY];
  let c0;
  [tmp9, tmp10] = items1;
  const tmp2Result = onPageChange(1659);
  class UserProfileStickyTabsTsx1 {
    constructor() {
      let items;
      const obj = { transform: items };
      items = [{ translateY: _undefined.get() }];
      ({ translateY: _undefined.get() });
      return obj;
    }
  }
  const items3 = [tmp10];
  UserProfileStickyTabsTsx1.__closure = items3;
  UserProfileStickyTabsTsx1.__workletHash = 5339155392821;
  UserProfileStickyTabsTsx1.__initData = tmp9;
  const animatedStyle = tmp2Result.useAnimatedStyle(UserProfileStickyTabsTsx1);
  const items4 = [closure_11, stickyTranslateY];
  c0 = undefined;
  [tmp12, tmp13] = items4;
  const tmp2Result5 = onPageChange(1659);
  class UserProfileStickyTabsTsx2 {
    constructor() {
      let opacity = 0;
      if (_undefined.get() > 0) {
        opacity = 1;
      }
      return { opacity };
    }
  }
  const items5 = [tmp13];
  UserProfileStickyTabsTsx2.__closure = items5;
  UserProfileStickyTabsTsx2.__workletHash = 9823756705292;
  UserProfileStickyTabsTsx2.__initData = tmp12;
  const animatedStyle1 = tmp2Result5.useAnimatedStyle(UserProfileStickyTabsTsx2);
  const tmp16 = useMeasuredLayoutDefault();
  const width = tmp16.width;
  let num = 0;
  ({ ref, onLayout } = tmp16);
  if (undefined !== width) {
    num = width;
  }
  const items6 = [onPageChange];
  const first = tmp6(react.useState(initialIndex), 1)[0];
  const callback = react.useCallback((arg0) => {
    const obj = ChatInputUtils;
    obj.dismissKeyboard();
    onPageChange(arg0);
  }, items6);
  const tmp2Result6 = onPageChange(15885);
  const measuredTabItems = tmp2Result6.useMeasuredTabItems(items);
  ({ items: items2, pageHeights } = measuredTabItems);
  const tmp2Result7 = onPageChange(9234);
  const segmentedControlState = tmp2Result7.useSegmentedControlState({ pageWidth: num, defaultIndex: first, items: items2, onPageChange: callback });
  const items7 = [closure_12, segmentedControlState];
  c0 = undefined;
  [tmp21, tmp22] = items7;
  const tmp2Result8 = onPageChange(1659);
  class UserProfileStickyTabsTsx3 {
    constructor() {
      const visiblePageRange = _undefined.visiblePageRange;
      return visiblePageRange.get();
    }
  }
  const items8 = [tmp22];
  UserProfileStickyTabsTsx3.__closure = items8;
  UserProfileStickyTabsTsx3.__workletHash = 104409108334;
  UserProfileStickyTabsTsx3.__initData = tmp21;
  const items9 = [closure_13, visiblePageRange];
  c0 = undefined;
  [tmp23, tmp24] = items9;
  class UserProfileStickyTabsTsx4 {
    constructor(arg0) {
      let result;
      const obj = c0;
      if (c0 != null) {
        result = obj.set(arg0);
      }
      return result;
    }
  }
  const items10 = [tmp24];
  UserProfileStickyTabsTsx4.__closure = items10;
  UserProfileStickyTabsTsx4.__workletHash = 14310930601229;
  UserProfileStickyTabsTsx4.__initData = tmp23;
  const animatedReaction = tmp2Result8.useAnimatedReaction(UserProfileStickyTabsTsx3, UserProfileStickyTabsTsx4);
  const obj4 = { style: items11, onLayout: onStickyTabsLayout, children: items13 };
  items11 = [tmp.stickyTabs, animatedStyle];
  const obj3 = { style, ref, onLayout, children: items14 };
  const View = tmp15(1659).View;
  const obj5 = { pointerEvents: "none", style: items12 };
  items12 = [absoluteFill.absoluteFill, { backgroundColor: tmp8 }, animatedStyle1];
  items13 = [closure_7(_modDef1659.View, obj5), ];
  const obj6 = { state: segmentedControlState, variant: str };
  str = undefined;
  const Tabs = tmp2(13573).Tabs;
  const tmp27 = closure_6;
  if (hasCustomProfileTheme) {
    str = "overlay";
  }
  items13[1] = closure_7(Tabs, obj6);
  items14 = [closure_8(View, obj4), closure_7(UserProfileTabPagesDefault, { state: segmentedControlState, pageHeights, scrollPosition, scrollViewRef })];
  return closure_8(tmp27, obj3);
});
let result = size.fileFinishedImporting("modules/user_profile/native/UserProfileStickyTabs.tsx");

export default memoResult;
