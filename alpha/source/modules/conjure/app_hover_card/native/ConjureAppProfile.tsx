// Module ID: 13057
// Function ID: 13058
// Name: ConjureAppProfile
// Dependencies: [19, 17, 21, 575, 5398, 6122, 7824, 12478, 5925, 5926, 13058, 2]
// Exports: default

// Module 13057 (ConjureAppProfile)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import Stack_Stack from "Stack/Stack" /* 5925 */;
import Text_Text from "Text/Text" /* 5926 */;
import FastImageDefault from "FastImage" /* 6122 */;
import ActionSheetHeaderBar from "ActionSheetHeaderBar" /* 7824 */;
import ConjureAppSheetIconDefault from "ConjureAppSheetIcon" /* 12478 */;
import ConjureSharedProjectTypeTagsDefault from "ConjureSharedProjectTypeTags" /* 13058 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size_mod from "module_2" /* 2 */;

let closure_4;
let hasOwnProperty;
let obj2;
let obj3;
let obj4;
let obj5;
let obj6;
const View = react_native.View;
({ jsx: closure_4, jsxs: hasOwnProperty } = Fragment);
const PX_16 = nativeDefault.space.PX_16;
const PX_4 = nativeDefault.space.PX_4;
let size = nativeDefault.space.PX_48 - 2 * PX_4;
let createStyles = createStyles_mod;
let obj = { coverFrame: { marginHorizontal: -PX_16 }, cover: obj2, handle: { top: 0 }, content: obj3, contentOverCover: obj4, icon: obj5, nameRow: obj6, name: { flexShrink: 1 } };
obj2 = { width: "100%", aspectRatio: 1.7777777777777777, backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGHEST };
createStyles = createStyles.createStyles;
obj3 = { gap: nativeDefault.space.PX_16, marginTop: nativeDefault.space.PX_16 };
obj4 = { marginTop: -nativeDefault.space.PX_24 };
obj5 = { alignSelf: "flex-start", borderWidth: PX_4, borderColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH, borderRadius: nativeDefault.radii.md, backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH };
obj6 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8 };
let closure_7 = createStyles(obj);
size = size_mod;
const result = size.fileFinishedImporting("modules/conjure/app_hover_card/native/ConjureAppProfile.tsx");

export default function ConjureAppProfile(arg0) {
  let actions;
  let application;
  let coverURL;
  let footer;
  let hasFullDescription;
  let items;
  let items3;
  let items4;
  let items5;
  let obj3;
  let obj7;
  let onClose;
  let onCoverError;
  let originalCreator;
  let tmp12;
  let types;
  ({ application, coverURL, hasFullDescription } = arg0);
  ({ onCoverError, onClose, types } = arg0);
  if (hasFullDescription === undefined) {
    hasFullDescription = false;
  }
  ({ originalCreator, actions, footer } = arg0);
  const tmp = closure_7();
  let str2;
  if (application.description != null) {
    str2 = str.trim();
  }
  if (str2 == null) {
    str2 = "";
  }
  let tmp2Result = null;
  if (null != coverURL) {
    const obj2 = { source: obj3, style: tmp.cover, accessible: false, onError: onCoverError };
    const obj = { style: tmp.coverFrame, children: items };
    obj3 = { uri: coverURL };
    items = [React3(FastImageDefault, obj2), ];
    const obj4 = { variant: "overlay", style: tmp.handle, onPress: onClose };
    items[1] = React3(ActionSheetHeaderBar.ActionSheetHeaderBar, obj4);
    tmp2Result = tmp2(tmp3, obj);
  }
  const items1 = [tmp2Result, , ];
  const items2 = [tmp.content, ];
  const obj5 = { style: items2, children: items3 };
  const tmp9 = null != coverURL && tmp.contentOverCover;
  items2[1] = tmp9;
  const obj6 = { style: tmp.icon, children: React3(tmp12, obj7) };
  obj7 = { application, size, radius: nativeDefault.radii.sm };
  tmp12 = ConjureAppSheetIconDefault;
  items3 = [React3(View, obj6), , ];
  const obj8 = { spacing: nativeDefault.space.PX_8, children: items5 };
  const Stack = Stack_Stack.Stack;
  const obj9 = { style: tmp.nameRow, children: items4 };
  items4 = [, ];
  const obj10 = { variant: "heading-lg/medium", color: "text-strong", lineClamp: 1, style: tmp.name, children: application.name };
  items4[0] = React3(Text_Text.Heading, obj10);
  items4[1] = React3(ConjureSharedProjectTypeTagsDefault, { types });
  items5 = [hasOwnProperty(View, obj9), , ];
  let tmp10Result = null;
  const tmp10 = React3;
  if ("" !== str2) {
    const Text = Text_Text.Text;
    const obj11 = { variant: "body-sm/normal", color: "text-subtle", lineClamp: 3, children: str2 };
    tmp10Result = tmp10(Text, obj11);
  }
  const obj12 = { children: items1 };
  items5[1] = tmp10Result;
  items5[2] = originalCreator;
  items3[1] = hasOwnProperty(Stack, obj8);
  items3[2] = actions;
  items1[1] = hasOwnProperty(View, obj5);
  items1[2] = footer;
  return hasOwnProperty(View, obj12);
};
