// Module ID: 13915
// Function ID: 13916
// Name: ConjureAppProfileCreator
// Dependencies: [19, 17, 21, 5242, 575, 5297, 1113, 4381, 5813, 1188, 5762, 2]
// Exports: default

// Module 13915 (ConjureAppProfileCreator)
import nativeDefault from "native" /* 575 */;
import _modDef4381 from "module_4381" /* 4381 */;
import showUserProfileActionSheetDefault from "showUserProfileActionSheet" /* 5813 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5242 */;
import size from "module_2" /* 2 */;

let c3;
let closure_4;
let hasOwnProperty;
let metroRequire;
let obj2;
let obj3;
({ Pressable: c3, View: closure_4 } = react_native);
({ jsx: hasOwnProperty, jsxs: metroRequire } = Fragment);
let createStyles = createStyles_mod;
let obj = { footer: obj2, creator: obj3, text: { flexShrink: 1 } };
obj2 = { marginTop: nativeDefault.space.PX_16, borderTopWidth: 1, borderTopColor: nativeDefault.colors.BORDER_SUBTLE };
createStyles = createStyles.createStyles;
obj3 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8, paddingVertical: nativeDefault.space.PX_12 };
let closure_7 = createStyles(obj);
const result = size.fileFinishedImporting("modules/conjure/app_hover_card/native/ConjureAppProfileCreator.tsx");

export default function ConjureAppProfileCreator(creator) {
  let ThorDA;
  let format;
  let guildId;
  let intl;
  let items;
  let obj3;
  let obj6;
  creator = creator.creator;
  ({ guildId, onClose: importDefault } = creator);
  const tmp = closure_7();
  let obj = creator(5297);
  const name = obj.getName(creator);
  const obj2 = { style: tmp.footer, children: closure_6(closure_3, obj3) };
  obj3 = {
    style: tmp.creator,
    accessibilityRole: "button",
    accessibilityLabel: intl.formatToPlainString(_modDef4381.ThorDA, { name }),
    onPress() {
      importDefault();
      const obj = { userId: creator.id };
      showUserProfileActionSheetDefault(obj);
    },
    children: items
  };
  intl = creator(1113).intl;
  const obj4 = { user: creator, guildId, size: creator(1188).AvatarSizes.XSMALL, accessible: false };
  const Avatar = creator(1188).Avatar;
  items = [closure_5(Avatar, obj4), ];
  const obj5 = { variant: "body-sm/normal", color: "text-subtle", lineClamp: 1, style: tmp.text, children: format(ThorDA, obj6) };
  const Text = tmp2(5762).Text;
  const intl2 = tmp2(1113).intl;
  format = intl2.format;
  obj6 = { name: closure_5(creator(5762).Text, { variant: "body-sm/normal", color: "text-strong", children: name }, "name") };
  ThorDA = _modDef4381.ThorDA;
  items[1] = closure_5(Text, obj5);
  return closure_5(closure_4, obj2);
};
