// Module ID: 19202
// Function ID: 19203
// Name: ConjureChatHeader
// Dependencies: [19, 17, 21, 575, 5310, 1635, 9184, 19203, 1114, 6959, 2]
// Exports: default

// Module 19202 (ConjureChatHeader)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import intl2 from "intl" /* 1114 */;
import useSafeAreaInsetsDefault from "useSafeAreaInsets" /* 1635 */;
import ArrowLargeLeftIcon2 from "ArrowLargeLeftIcon" /* 6959 */;
import ClientThemesOverrides from "ClientThemesOverrides" /* 9184 */;
import AnimatedPressableOpacityDefault from "AnimatedPressableOpacity" /* 19203 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5310 */;
import size from "module_2" /* 2 */;

let closure_4;
let hasOwnProperty;
const View = react_native.View;
({ jsx: closure_4, jsxs: hasOwnProperty } = Fragment);
const PX_48 = nativeDefault.space.PX_48;
let closure_7 = createStyles.createStyles((paddingTop) => {
  const obj = { header: { flexDirection: "row", alignItems: "center", flexShrink: 0, minHeight: paddingTop + PX_48, paddingTop, paddingStart: nativeDefault.space.PX_8, paddingEnd: nativeDefault.space.PX_16 }, back: { padding: nativeDefault.space.PX_8 } };
  ({ flexDirection: "row", alignItems: "center", flexShrink: 0, minHeight: paddingTop + PX_48, paddingTop, paddingStart: nativeDefault.space.PX_8, paddingEnd: nativeDefault.space.PX_16 });
  ({ padding: nativeDefault.space.PX_8 });
  return obj;
});
const result = size.fileFinishedImporting("modules/conjure/builder/native/ConjureChatHeader.tsx");

export default function ConjureChatHeader(arg0) {
  let ArrowLargeLeftIcon;
  let actions;
  let intl;
  let items;
  let items1;
  let obj4;
  let onBack;
  let title;
  ({ title, actions, onBack } = arg0);
  const tmp = closure_7(useSafeAreaInsetsDefault().top);
  const obj2 = { style: items, children: items1 };
  items = [tmp.header, ];
  const obj = ClientThemesOverrides;
  items[1] = obj.useGradientTop();
  const obj3 = { style: tmp.back, onPress: onBack, accessibilityRole: "button", accessibilityLabel: intl.string(intl2.t["13/7kX"]), children: React3(ArrowLargeLeftIcon, obj4) };
  const tmp2 = AnimatedPressableOpacityDefault;
  intl = intl2.intl;
  obj4 = { size: "md", color: nativeDefault.colors.INTERACTIVE_ICON_DEFAULT };
  ArrowLargeLeftIcon = ArrowLargeLeftIcon2.ArrowLargeLeftIcon;
  items1 = [React3(tmp2, obj3), title, actions];
  return hasOwnProperty(View, obj2);
};
export const CONJURE_EDITOR_HEADER_HEIGHT = PX_48;
