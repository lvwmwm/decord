// Module ID: 11611
// Function ID: 11612
// Name: NsfwGateChat
// Dependencies: [19, 17, 21, 11612, 11613, 5204, 575, 5921, 6917, 5725, 1113, 2]
// Exports: default

// Module 11611 (NsfwGateChat)
import nativeDefault from "native" /* 575 */;
import intl2 from "intl" /* 1113 */;
import Text_Text from "Text/Text" /* 5725 */;
import FastImageDefault from "FastImage" /* 5921 */;
import react_native from "react-native" /* 6917 */;
import _modDef11612 from "module_11612" /* 11612 */;
import _modDef11613 from "module_11613" /* 11613 */;
import react from "react" /* 19 */;
import react_native2 from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5204 */;
import size from "module_2" /* 2 */;

let StyleSheet;
let c3;
let closure_4;
let hasOwnProperty;
let metroRequire;
let obj6;
({ View: c3, StyleSheet } = react_native2);
({ jsx: closure_4, jsxs: hasOwnProperty, Fragment: metroRequire } = Fragment);
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef11612 };
obj[1] = obj2;
let obj3 = { uri: _modDef11612 };
obj[2] = obj3;
let obj4 = { uri: _modDef11613 };
obj[3] = obj4;
let createStyles = createStyles_mod;
let obj5 = { container: obj6, border: { height: StyleSheet.hairlineWidth, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST }, image: { width: 274.5, height: 110 }, description: { marginTop: 16, textAlign: "center" } };
obj6 = { flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW, alignItems: "center", justifyContent: "center" };
createStyles = createStyles.createStyles;
({ height: StyleSheet.hairlineWidth, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST });
let closure_8 = createStyles(obj5);
const result = size.fileFinishedImporting("modules/age_gate/native/components/NsfwGateChat.tsx");

export default function NsfwGateChat() {
  let intl;
  let items;
  let items1;
  let obj5;
  const tmp = closure_8();
  obj = { children: items };
  items = [, ];
  const obj2 = { style: tmp.border };
  items[0] = React3(_false, obj2);
  const obj3 = { style: tmp.container, children: items1 };
  const obj4 = { source: obj5.getAssetSource(obj), style: tmp.image };
  const tmp2 = FastImageDefault;
  obj5 = react_native;
  items1 = [React3(tmp2, obj4), ];
  const obj6 = { style: tmp.description, variant: "body-md/medium", color: "text-muted", children: intl.string(intl2.t.W4Qyxr) };
  const Text = Text_Text.Text;
  intl = intl2.intl;
  items1[1] = React3(Text, obj6);
  items[1] = hasOwnProperty(_false, obj3);
  return hasOwnProperty(metroRequire, obj);
};
