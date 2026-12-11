// Module ID: 18976
// Function ID: 18977
// Name: UnavailableNotice
// Dependencies: [19, 17, 21, 5242, 575, 18500, 5762, 2]
// Exports: default

// Module 18976 (UnavailableNotice)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import Text_Text from "Text/Text" /* 5762 */;
import PremiumRoleUnavailableImage from "PremiumRoleUnavailableImage" /* 18500 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5242 */;
import size from "module_2" /* 2 */;

let c3;
let closure_4;
let obj2;
let obj3;
const View = react_native.View;
({ jsx: c3, jsxs: closure_4 } = Fragment);
let createStyles = createStyles_mod;
let obj = { container: obj2, brightTitle: obj3, unavailableContainer: { justifyContent: "center" }, unavailableInfo: { alignItems: "center", justifyContent: "center" }, unavailableDescription: { marginTop: 8, marginHorizontal: 16, textAlign: "center" }, joinCtaTitle: { alignSelf: "center", marginTop: 16, paddingHorizontal: 24, textAlign: "center" } };
obj2 = { flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW };
createStyles = createStyles.createStyles;
obj3 = { color: nativeDefault.colors.MOBILE_TEXT_HEADING_PRIMARY };
let closure_5 = createStyles(obj);
const result = size.fileFinishedImporting("modules/guild_role_subscriptions/native/components/UnavailableNotice.tsx");

export default function UnavailableNotice(brightTitle) {
  let description;
  let items;
  let items1;
  let obj2;
  let title;
  let tmp4;
  brightTitle = brightTitle.brightTitle;
  ({ title, description } = brightTitle);
  const tmp = closure_5();
  const obj = { style: items, children: tmp4(View, obj2) };
  items = [, ];
  ({ container: arr[0], unavailableContainer: arr[1] } = tmp);
  obj2 = { style: tmp.unavailableInfo, children: items1 };
  items1 = [_false(PremiumRoleUnavailableImage.PremiumRoleUnavailableImage, {}), , ];
  const items2 = [tmp.joinCtaTitle, ];
  const Text = Text_Text.Text;
  tmp4 = React3;
  if (brightTitle) {
    brightTitle = tmp.brightTitle;
  }
  items2[1] = brightTitle;
  items1[1] = _false(Text, { variant: "heading-lg/semibold", color: "text-default", style: items2, children: title });
  const obj3 = { style: tmp.unavailableDescription, variant: "body-sm/medium", color: "text-default", children: description };
  items1[2] = _false(Text_Text.Text, obj3);
  return _false(View, obj);
};
