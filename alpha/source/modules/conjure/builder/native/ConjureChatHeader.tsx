// Module ID: 19634
// Function ID: 19635
// Name: ConjureChatHeader
// Dependencies: [19, 17, 21, 575, 5398, 1637, 15332, 1114, 7055, 2]
// Exports: default

// Module 19634 (ConjureChatHeader)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import intl2 from "intl" /* 1114 */;
import useSafeAreaInsetsDefault from "useSafeAreaInsets" /* 1637 */;
import ArrowLargeLeftIcon2 from "ArrowLargeLeftIcon" /* 7055 */;
import AnimatedPressableOpacityDefault from "AnimatedPressableOpacity" /* 15332 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5398 */;
import size_mod from "module_2" /* 2 */;

let closure_4;
let hasOwnProperty;
const View = react_native.View;
({ jsx: closure_4, jsxs: hasOwnProperty } = Fragment);
const sum = nativeDefault.space.PX_48 + nativeDefault.space.PX_8;
const metroRequire = sum;
const PX_40 = nativeDefault.space.PX_40;
const hitSlop = nativeDefault.space.PX_4 / 2;
let closure_9 = createStyles.createStyles((arg0) => {
  const obj = { header: { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8, flexShrink: 0, minHeight: arg0 + metroRequire, paddingTop: arg0 + nativeDefault.space.PX_4, paddingBottom: nativeDefault.space.PX_4, paddingHorizontal: nativeDefault.space.PX_8 }, action: size, center: { flex: 1, minWidth: 0, alignItems: "center", justifyContent: "center" } };
  size = { width: PX_40, height: PX_40, alignItems: "center", justifyContent: "center" };
  ({ flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8, flexShrink: 0, minHeight: arg0 + metroRequire, paddingTop: arg0 + nativeDefault.space.PX_4, paddingBottom: nativeDefault.space.PX_4, paddingHorizontal: nativeDefault.space.PX_8 });
  return obj;
});
let size = size_mod;
const result = size.fileFinishedImporting("modules/conjure/builder/native/ConjureChatHeader.tsx");

export default function ConjureChatHeader(arg0) {
  let ArrowLargeLeftIcon;
  let center;
  let intl;
  let items;
  let obj3;
  let onBack;
  let rightAction;
  ({ center, rightAction, onBack } = arg0);
  const tmp = closure_9(useSafeAreaInsetsDefault().top);
  const obj = { style: tmp.header, children: items };
  const obj2 = { style: tmp.action, hitSlop, onPress: onBack, accessibilityRole: "button", accessibilityLabel: intl.string(intl2.t["13/7kX"]), children: React3(ArrowLargeLeftIcon, obj3) };
  const tmp2 = AnimatedPressableOpacityDefault;
  intl = intl2.intl;
  obj3 = { size: "md", color: nativeDefault.colors.INTERACTIVE_ICON_DEFAULT };
  ArrowLargeLeftIcon = ArrowLargeLeftIcon2.ArrowLargeLeftIcon;
  items = [React3(tmp2, obj2), , ];
  const obj4 = { style: tmp.center, children: center };
  items[1] = React3(View, obj4);
  const obj5 = { style: tmp.action, children: rightAction };
  items[2] = React3(View, obj5);
  return hasOwnProperty(View, obj);
};
export const CONJURE_EDITOR_HEADER_HEIGHT = sum;
