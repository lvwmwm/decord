// Module ID: 19197
// Function ID: 19198
// Name: ConjureChatHeader
// Dependencies: [32, 19, 17, 21, 575, 5310, 1635, 9182, 19198, 10730, 1114, 2]
// Exports: default

// Module 19197 (ConjureChatHeader)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import intl2 from "intl" /* 1114 */;
import useSafeAreaInsetsDefault from "useSafeAreaInsets" /* 1635 */;
import ClientThemesOverrides from "ClientThemesOverrides" /* 9182 */;
import XLargeIcon from "XLargeIcon" /* 10730 */;
import ConjureEditorIconButtonDefault from "ConjureEditorIconButton" /* 19198 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5310 */;
import size from "module_2" /* 2 */;

let metroImportDefault;
let metroRequire;
const View = react_native.View;
({ jsx: metroRequire, jsxs: metroImportDefault } = Fragment);
const PX_48 = nativeDefault.space.PX_48;
let closure_9 = createStyles.createStyles((paddingTop) => {
  const obj = { header: { flexDirection: "row", alignItems: "center", flexShrink: 0, gap: nativeDefault.space.PX_8, minHeight: paddingTop + PX_48, paddingTop, paddingHorizontal: nativeDefault.space.PX_12 }, side: { flexDirection: "row" }, end: { justifyContent: "flex-end" }, buttons: { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8 }, title: { flex: 1, alignItems: "center" } };
  ({ flexDirection: "row", alignItems: "center", flexShrink: 0, gap: nativeDefault.space.PX_8, minHeight: paddingTop + PX_48, paddingTop, paddingHorizontal: nativeDefault.space.PX_12 });
  ({ flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8 });
  return obj;
});
const result = size.fileFinishedImporting("modules/conjure/builder/native/ConjureChatHeader.tsx");

export default function ConjureChatHeader(arg0) {
  let actions;
  let c0;
  let closure_1;
  let first;
  let intl;
  let items;
  let items1;
  let items2;
  let items3;
  let obj4;
  let obj5;
  let obj8;
  let onClose;
  let title;
  let tmp10;
  let tmp2;
  c0 = undefined;
  closure_1 = undefined;
  ({ title, actions, onClose } = arg0);
  const top = useSafeAreaInsetsDefault().top;
  [tmp2, c0] = react.useState(0);
  _slicedToArray(react.useState(0), 2);
  [first, closure_1] = react.useState(0);
  const tmp5 = closure_9(top);
  const bound = Math.max(tmp2, first);
  const obj = ClientThemesOverrides;
  const gradientTop = obj.useGradientTop();
  const callback = react.useCallback((nativeEvent) => _undefined(nativeEvent.nativeEvent.layout.width), []);
  const obj2 = { style: items, children: items2 };
  items = [tmp5.header, gradientTop];
  const obj3 = { style: items1, children: metroRequire(View, obj4) };
  items1 = [tmp5.side, { width: bound }];
  obj4 = { style: tmp5.buttons, onLayout: callback, children: metroRequire(tmp10, obj5) };
  const callback1 = react.useCallback((nativeEvent) => closure_1(nativeEvent.nativeEvent.layout.width), []);
  obj5 = { IconComponent: XLargeIcon.XLargeIcon, onPress: onClose, accessibilityLabel: intl.string(intl2.t.cpT0Cq) };
  tmp10 = ConjureEditorIconButtonDefault;
  intl = intl2.intl;
  items2 = [metroRequire(View, obj3), , ];
  const obj6 = { style: tmp5.title, children: title };
  items2[1] = metroRequire(View, obj6);
  const obj7 = { style: items3, children: metroRequire(View, obj8) };
  items3 = [, , ];
  ({ side: arr4[0], end: arr4[1] } = tmp5);
  items3[2] = { width: bound };
  obj8 = { style: tmp5.buttons, onLayout: callback1, children: actions };
  items2[2] = metroRequire(View, obj7);
  return metroImportDefault(View, obj2);
};
export const CONJURE_EDITOR_HEADER_HEIGHT = PX_48;
