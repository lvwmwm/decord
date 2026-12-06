// Module ID: 19007
// Function ID: 19008
// Name: ConjurePreviewAddBotBanner
// Dependencies: [19, 17, 21, 5186, 575, 18908, 5707, 1113, 4338, 5721, 8038, 6883, 2]
// Exports: default

// Module 19007 (ConjurePreviewAddBotBanner)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import intl5 from "intl" /* 1113 */;
import _modDef4338 from "module_4338" /* 4338 */;
import Text_Text from "Text/Text" /* 5707 */;
import XSmallIcon from "XSmallIcon" /* 6883 */;
import ConjureNativeCardSurfaceDefault from "ConjureNativeCardSurface" /* 18908 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5186 */;
import size from "module_2" /* 2 */;

let closure_4;
let hasOwnProperty;
let obj2;
let obj3;
const View = react_native.View;
({ jsx: closure_4, jsxs: hasOwnProperty } = Fragment);
let createStyles = createStyles_mod;
let obj = { banner: obj2, label: obj3 };
obj2 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8, paddingVertical: nativeDefault.space.PX_4, paddingRight: nativeDefault.space.PX_4 };
createStyles = createStyles.createStyles;
obj3 = { flex: 1, gap: nativeDefault.space.PX_4 };
let closure_6 = createStyles(obj);
const result = size.fileFinishedImporting("modules/conjure/preview_add_bot_prompt/native/ConjurePreviewAddBotBanner.tsx");

export default function ConjurePreviewAddBotBanner(loading) {
  let intl4;
  let items;
  let items1;
  let obj5;
  let onAddBot;
  let onDismiss;
  let permissions;
  let reason;
  ({ reason, permissions } = loading);
  if (permissions === undefined) {
    permissions = [];
  }
  loading = loading.loading;
  ({ onAddBot, onDismiss } = loading);
  const tmp = closure_6();
  const obj = { style: tmp.banner, children: items1 };
  const obj2 = { style: tmp.label, children: items };
  const tmp6 = ConjureNativeCardSurfaceDefault;
  const Text = Text_Text.Text;
  const intl = intl5.intl;
  const string = intl.string;
  const tmp10 = _modDef4338;
  items = [, , ];
  const obj3 = { variant: "body-sm/semibold", color: "text-default", children: string(permissions.length > 0 ? tmp10.cSQsHm : tmp10.sRzJdk) };
  items[0] = React3(Text, obj3);
  let tmp8Result = "" !== reason;
  const tmp7 = View;
  if (tmp8Result) {
    const Text2 = tmp9(5707).Text;
    const intl2 = tmp9(1113).intl;
    const formatToPlainString = intl2.formatToPlainString;
    const tmp4Result = _modDef4338;
    const obj4 = { variant: "body-sm/normal", color: "text-muted", children: formatToPlainString(permissions.length > 0 ? tmp4Result["y++jD4"] : tmp4Result.cbU1iq, obj5) };
    obj5 = { reason };
    tmp8Result = tmp8(Text2, obj4);
  }
  items[1] = tmp8Result;
  let tmp8Result2 = tmp2;
  if (tmp8Result2) {
    const obj6 = { variant: "body-sm/medium", color: "text-default", children: permissions.join(", ") };
    const Text3 = tmp9(5707).Text;
    tmp8Result2 = tmp8(Text3, obj6);
  }
  items[2] = tmp8Result2;
  items1 = [hasOwnProperty(tmp7, obj2), , ];
  const Button = tmp9(5721).Button;
  const intl3 = tmp9(1113).intl;
  const string2 = intl3.string;
  const tmp4Result2 = _modDef4338;
  const obj7 = { variant: "primary", size: "sm", text: string2(permissions.length > 0 ? tmp4Result2.MPmoqj : tmp4Result2.RGeB11), onPress: onAddBot, loading };
  items1[1] = React3(Button, obj7);
  const obj8 = { variant: "tertiary", size: "sm", icon: React3(XSmallIcon.XSmallIcon, { size: "sm" }), onPress: onDismiss, disabled: loading, accessibilityLabel: intl4.string(_modDef4338.fTN8Xq) };
  const IconButton = tmp9(8038).IconButton;
  intl4 = tmp9(1113).intl;
  items1[2] = React3(IconButton, obj8);
  return hasOwnProperty(tmp6, obj);
};
