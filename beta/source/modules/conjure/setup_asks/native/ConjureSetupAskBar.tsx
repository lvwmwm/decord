// Module ID: 19278
// Function ID: 19279
// Name: ConjureSetupAskBar
// Dependencies: [19, 17, 21, 5186, 575, 19145, 18947, 5708, 1113, 4338, 5722, 8039, 6884, 2]
// Exports: default

// Module 19278 (ConjureSetupAskBar)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import openConjureSetupAskFormDefault from "openConjureSetupAskForm" /* 19145 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5186 */;
import size from "module_2" /* 2 */;

let hasOwnProperty;
let metroRequire;
let obj2;
let obj3;
const View = react_native.View;
({ jsx: hasOwnProperty, jsxs: metroRequire } = Fragment);
let createStyles = createStyles_mod;
let obj = { bar: obj2, label: obj3 };
obj2 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8, paddingVertical: nativeDefault.space.PX_4, paddingRight: nativeDefault.space.PX_4 };
createStyles = createStyles.createStyles;
obj3 = { flex: 1, flexDirection: "row", flexWrap: "wrap", alignItems: "baseline", columnGap: nativeDefault.space.PX_8 };
let closure_7 = createStyles(obj);
const result = size.fileFinishedImporting("modules/conjure/setup_asks/native/ConjureSetupAskBar.tsx");

export default function ConjureSetupAskBar(projectId) {
  let intl;
  let intl2;
  let intl3;
  let intl4;
  let items1;
  let items2;
  let obj5;
  projectId = projectId.projectId;
  const ask = projectId.ask;
  const onDismiss = projectId.onDismiss;
  const tmp = closure_7();
  const items = [ask, projectId];
  const callback = react.useCallback(() => openConjureSetupAskFormDefault(projectId, ask.form), items);
  const obj = { style: tmp.bar, children: items2 };
  const obj2 = { style: tmp.label, children: items1 };
  const obj3 = { variant: "body-sm/semibold", color: "text-default", children: intl.string(ask(4338).DLw3tf) };
  const tmp3 = ask(18947);
  const Text = projectId(5708).Text;
  intl = projectId(1113).intl;
  items1 = [closure_5(Text, obj3), ];
  const obj4 = { variant: "body-sm/normal", color: "text-muted", children: intl2.formatToPlainString(ask(4338).GCBZ4y, obj5) };
  const Text2 = projectId(5708).Text;
  intl2 = projectId(1113).intl;
  obj5 = { count: ask.needed };
  items1[1] = closure_5(Text2, obj4);
  items2 = [closure_6(View, obj2), , ];
  const obj6 = { variant: "primary", size: "sm", text: intl3.string(ask(4338).OCzOAI), onPress: callback };
  const Button = projectId(5722).Button;
  intl3 = projectId(1113).intl;
  items2[1] = closure_5(Button, obj6);
  const obj7 = { variant: "tertiary", size: "sm", icon: closure_5(projectId(6884).XSmallIcon, { size: "sm" }), onPress: onDismiss, accessibilityLabel: intl4.string(ask(4338)["920tul"]) };
  const IconButton = projectId(8039).IconButton;
  intl4 = projectId(1113).intl;
  items2[2] = closure_5(IconButton, obj7);
  return closure_6(tmp3, obj);
};
