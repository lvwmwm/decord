// Module ID: 16483
// Function ID: 16484
// Name: FloatingNavBar
// Dependencies: [19, 17, 21, 575, 5186, 9091, 5707, 1633, 5247, 9622, 5734, 2]
// Exports: FloatingNavBarButton, FloatingNavBarTabButton, FloatingNavBarTabList, default

// Module 16483 (FloatingNavBar)
import nativeDefault from "native" /* 575 */;
import useSafeAreaInsetsDefault from "useSafeAreaInsets" /* 1633 */;
import native from "native" /* 5247 */;
import LinearGradientDefault from "LinearGradient" /* 5734 */;
import native2 from "native" /* 9091 */;
import useUserProfileFloatingNavBarColorsDefault from "useUserProfileFloatingNavBarColors" /* 9622 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5186 */;
import size from "module_2" /* 2 */;

let closure_4;
let hasOwnProperty;
let metroImportDefault;
let metroRequire;
let tmp3;
const Text_Text = tmp3(5707);
function BaseButton(arg0) {
  let IconComponent;
  let accessibilityRole;
  let items;
  let label;
  let onPress;
  let selected;
  let tmp5;
  ({ label, selected } = arg0);
  ({ IconComponent, accessibilityRole, onPress } = arg0);
  const tmp = closure_11(true === selected);
  const obj = { style: tmp.button, accessibilityRole, accessibilityLabel: label, accessibilityState: tmp5, onPress, hitSlop: rect, children: items };
  tmp5 = undefined;
  const PressableScale = native2.PressableScale;
  const tmp2 = metroImportDefault;
  if (null != selected) {
    tmp5 = { selected };
    const obj2 = { selected };
  }
  items = [, ];
  const obj3 = { size: "md", color: nativeDefault.colors.TEXT_DEFAULT };
  items[0] = metroRequire(IconComponent, obj3);
  const obj4 = { style: tmp.label, variant: "body-xs/semibold", color: "text-default", maxFontSizeMultiplier: 2, lineClamp: 1, children: label };
  items[1] = metroRequire(Text_Text.Text, obj4);
  return tmp2(PressableScale, obj);
}
({ StyleSheet: closure_4, View: hasOwnProperty } = react_native);
({ jsx: metroRequire, jsxs: metroImportDefault } = Fragment);
const rect = { top: nativeDefault.space.PX_4, bottom: nativeDefault.space.PX_4 };
let createStyles = createStyles_mod;
let closure_9 = createStyles.createStyles((arg0, backgroundColor, borderColor) => {
  let obj2;
  let obj3;
  let obj4;
  const obj = { wrap: obj2, scrim: obj3, bar: obj4 };
  obj2 = { top: undefined, alignItems: "center", paddingHorizontal: nativeDefault.space.PX_16 };
  const merged = Object.assign(React3.absoluteFillObject);
  obj3 = {};
  const merged1 = Object.assign(React3.absoluteFillObject);
  obj4 = { marginBottom: nativeDefault.space.PX_4 + arg0, maxWidth: "100%", padding: nativeDefault.space.PX_4, borderRadius: nativeDefault.radii.lg, backgroundColor, borderColor, borderWidth: 1, flexDirection: "row" };
  const merged2 = Object.assign(nativeDefault.shadows.SHADOW_HIGH);
  return obj;
});
createStyles = createStyles_mod;
let closure_10 = createStyles.createStyles({ tabList: { flexDirection: "row", flexShrink: 1 } });
createStyles = createStyles_mod;
let closure_11 = createStyles.createStyles((arg0) => {
  let prop;
  const obj = { width: 72, flexShrink: 1, minHeight: 48, borderRadius: nativeDefault.modules.button.BORDER_RADIUS, backgroundColor: prop, alignItems: "center", justifyContent: "center" };
  prop = undefined;
  if (arg0) {
    prop = tmp(575).colors.BACKGROUND_MOD_STRONG;
  }
  const obj2 = { button: obj, label: { marginTop: nativeDefault.space.PX_4, textAlign: "center" } };
  ({ marginTop: nativeDefault.space.PX_4, textAlign: "center" });
  return obj2;
});
const result = size.fileFinishedImporting("modules/user_settings/profiles/native/FloatingNavBar.tsx");

export default function FloatingNavBar(onHeightChange) {
  let items1;
  onHeightChange = onHeightChange.onHeightChange;
  const children = onHeightChange.children;
  const bottom = useSafeAreaInsetsDefault().bottom;
  const obj = native;
  const themeContext = obj.useThemeContext();
  const tmp2 = useUserProfileFloatingNavBarColorsDefault(themeContext);
  const gradientProps = tmp2.gradientProps;
  const tmp3 = closure_9(bottom, tmp2.baseColor, tmp2.borderColor);
  const items = [onHeightChange];
  const obj2 = {
    style: tmp3.wrap,
    pointerEvents: "box-none",
    onLayout: react.useCallback((nativeEvent) => {
      if (onHeightChange != null) {
        tmp(nativeEvent.nativeEvent.layout.height);
      }
    }, items),
    children: items1
  };
  const obj3 = { style: tmp3.scrim, pointerEvents: "none" };
  const tmp4 = LinearGradientDefault;
  const merged = Object.assign(gradientProps);
  items1 = [metroRequire(tmp4, obj3), ];
  const obj4 = { style: tmp3.bar, children };
  items1[1] = metroRequire(hasOwnProperty, obj4);
  return metroImportDefault(hasOwnProperty, obj2);
};
export function FloatingNavBarButton(arg0) {
  const obj = { accessibilityRole: "button" };
  const merged = Object.assign(arg0);
  return metroRequire(BaseButton, obj);
}
export function FloatingNavBarTabButton(arg0) {
  const obj = { accessibilityRole: "tab" };
  const merged = Object.assign(arg0);
  return metroRequire(BaseButton, obj);
}
export function FloatingNavBarTabList(children) {
  const obj = { style: closure_10().tabList, accessibilityRole: "tablist", children: children.children };
  return metroRequire(hasOwnProperty, obj);
}
