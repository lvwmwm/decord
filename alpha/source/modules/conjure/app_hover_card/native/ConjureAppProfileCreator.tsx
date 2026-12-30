// Module ID: 12955
// Function ID: 12956
// Name: ConjureAppProfileCreator
// Dependencies: [19, 17, 5399, 5311, 21, 5398, 575, 504, 6713, 9566, 8645, 5599, 1189, 5926, 1114, 4499, 5978, 2]
// Exports: ConjureAppOriginalCreator, default

// Module 12955 (ConjureAppProfileCreator)
import nativeDefault from "native" /* 575 */;
import _modDef4499 from "module_4499" /* 4499 */;
import showUserProfileActionSheetDefault from "showUserProfileActionSheet" /* 5978 */;
import useDisplayNameStylesDefault from "useDisplayNameStyles" /* 6713 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import AccessibilityStore from "AccessibilityStore" /* 5399 */;
import GuildMemberStore from "GuildMemberStore" /* 5311 */;
import Fragment_mod from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, importDefault;

let c9;
let closure_4;
let hasOwnProperty;
let metroImportAll;
let obj2;
let obj3;
let obj4;
function useStyledCreatorName(creator, guildId) {
  let Fragment;
  let obj9;
  let roleStyle;
  let tmp13;
  let tmp19;
  _require = creator;
  const tmp = guildId;
  importDefault = guildId;
  const items = [AccessibilityStore];
  const obj = require("get initialized");
  const stateFromStores = obj.useStateFromStores(items, () => roleStyle.roleStyle);
  const items1 = [GuildMemberStore];
  const items2 = [guildId, creator.id];
  const obj2 = require("get initialized");
  const stateFromStores1 = obj2.useStateFromStores(items1, () => {
    let member = null;
    if (null != guildId) {
      member = GuildMemberStore.getMember(tmp, creator.id);
    }
    return member;
  }, items2);
  let colorString;
  if (stateFromStores1 != null) {
    colorString = stateFromStores1.colorString;
  }
  if (colorString == null) {
    colorString = null;
  }
  let colorStrings;
  if (stateFromStores1 != null) {
    colorStrings = stateFromStores1.colorStrings;
  }
  if (colorStrings == null) {
    colorStrings = null;
  }
  const obj3 = { userId: creator.id, guildId: tmp };
  const tmp8 = useDisplayNameStylesDefault(obj3);
  const tmp2Result = require("useDisplayNameStylesFont");
  const displayNameStylesFont = tmp2Result.useDisplayNameStylesFont({ displayNameStyles: tmp8 });
  const tmp2Result4 = require("enhanced_role_colors/EnhancedRoleColorUtils");
  const processColorStringsArray = tmp2Result4.useProcessColorStringsArray(colorStrings);
  let nick;
  const tmp2Result5 = require("enhanced_role_colors/EnhancedRoleColorUtils");
  const isRoleStyleAndRoleColorsEligibleForERC = tmp2Result5.useIsRoleStyleAndRoleColorsEligibleForERC(tmp, creator.id, stateFromStores, processColorStringsArray);
  if (stateFromStores1 != null) {
    nick = stateFromStores1.nick;
  }
  if (nick == null) {
    const tmp2Result6 = require("UserUtils");
    nick = tmp2Result6.getName(creator);
  }
  let tmp15Result = "dot" === stateFromStores;
  const obj4 = { name: nick, styledName: tmp13(Fragment, obj9, "name") };
  Fragment = react.Fragment;
  tmp13 = closure_9;
  if (tmp15Result) {
    tmp15Result = null != colorString;
  }
  if (tmp15Result) {
    const obj5 = { color: colorString, colors: colorStrings, guildId: tmp, size: "small" };
    const RoleDot = tmp2(1189).RoleDot;
    tmp15Result = closure_8(RoleDot, obj5);
  }
  const items3 = [tmp15Result, ];
  let tmp17 = "username" === stateFromStores;
  const Text = tmp2(5926).Text;
  const tmp16 = closure_8;
  if (tmp17) {
    tmp17 = null != colorString;
  }
  if (tmp17) {
    tmp17 = { color: colorString };
    const obj6 = { color: colorString };
  }
  const items4 = [tmp17, ];
  let tmp18 = null != displayNameStylesFont;
  if (tmp18) {
    tmp18 = { fontFamily: displayNameStylesFont };
    const obj7 = { fontFamily: displayNameStylesFont };
  }
  const obj8 = { variant: "body-sm/normal", color: "text-strong", style: items4, gradientColors: tmp19, children: nick };
  items4[1] = tmp18;
  tmp19 = undefined;
  if (isRoleStyleAndRoleColorsEligibleForERC) {
    tmp19 = processColorStringsArray;
  }
  obj9 = { children: items3 };
  items3[1] = tmp16(Text, obj8);
  return obj4;
}
({ Pressable: closure_4, View: hasOwnProperty } = react_native);
let Fragment = Fragment_mod;
({ jsx: metroImportAll, jsxs: c9 } = Fragment);
let createStyles = createStyles_mod;
let obj = { footer: obj2, creator: obj3, originalRow: obj4, text: { flexShrink: 1 } };
obj2 = { marginTop: nativeDefault.space.PX_16, borderTopWidth: 1, borderTopColor: nativeDefault.colors.BORDER_SUBTLE };
createStyles = createStyles.createStyles;
obj3 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8, paddingVertical: nativeDefault.space.PX_12 };
obj4 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_6 };
let closure_10 = createStyles(obj);
const result = size.fileFinishedImporting("modules/conjure/app_hover_card/native/ConjureAppProfileCreator.tsx");

export default function ConjureAppProfileCreator(creator) {
  let ThorDA;
  let guildId;
  let intl;
  let intl2;
  let items;
  let name;
  let obj2;
  let showDivider;
  let styledName;
  creator = creator.creator;
  let flag = creator.isCopy;
  if (flag === undefined) {
    flag = false;
  }
  ({ guildId, onClose: importDefault, showDivider } = creator);
  if (showDivider === undefined) {
    showDivider = true;
  }
  const tmp = closure_10();
  ({ name, styledName } = useStyledCreatorName(creator, guildId));
  const tmp2 = useStyledCreatorName(creator, guildId);
  const tmp4 = _modDef4499;
  if (flag) {
    ThorDA = tmp4.O3UUmm;
  } else {
    ThorDA = tmp4.ThorDA;
  }
  let footer;
  const tmp7 = closure_5;
  if (showDivider) {
    footer = tmp.footer;
  }
  let obj = { style: footer, children: closure_9(closure_4, obj2) };
  obj2 = {
    style: tmp.creator,
    accessibilityRole: "button",
    accessibilityLabel: intl.formatToPlainString(ThorDA, { name }),
    onPress() {
      importDefault();
      const obj = { userId: creator.id };
      showUserProfileActionSheetDefault(obj);
    },
    children: items
  };
  intl = creator(1114).intl;
  const obj3 = { user: creator, guildId, size: creator(1189).AvatarSizes.XSMALL, accessible: false };
  const Avatar = creator(1189).Avatar;
  items = [closure_8(Avatar, obj3), ];
  const obj4 = { variant: "body-sm/normal", color: "text-subtle", lineClamp: 1, style: tmp.text, children: intl2.format(ThorDA, { name: styledName }) };
  const Text = tmp11(5926).Text;
  intl2 = tmp11(1114).intl;
  items[1] = closure_8(Text, obj4);
  return closure_8(tmp7, obj);
};
export function ConjureAppOriginalCreator(originalCreator) {
  let guildId;
  let intl;
  let intl2;
  let items;
  let name;
  let styledName;
  originalCreator = originalCreator.originalCreator;
  ({ guildId, onClose: importDefault } = originalCreator);
  const tmp = closure_10();
  const tmp2 = useStyledCreatorName(originalCreator, guildId);
  let obj = {
    style: tmp.originalRow,
    accessibilityRole: "button",
    accessibilityLabel: intl.formatToPlainString(_modDef4499.Lx1r08, { name }),
    onPress() {
      importDefault();
      const obj = { userId: originalCreator.id };
      showUserProfileActionSheetDefault(obj);
    },
    children: items
  };
  ({ name, styledName } = tmp2);
  intl = originalCreator(1114).intl;
  const obj2 = { user: originalCreator, guildId, size: originalCreator(1189).AvatarSizes.XXSMALL, accessible: false };
  const Avatar = originalCreator(1189).Avatar;
  items = [closure_8(Avatar, obj2), ];
  const obj3 = { variant: "body-sm/normal", color: "text-subtle", lineClamp: 1, style: tmp.text, children: intl2.format(_modDef4499.Lx1r08, { name: styledName }) };
  const Text = tmp5(5926).Text;
  intl2 = tmp5(1114).intl;
  items[1] = closure_8(Text, obj3);
  return closure_9(closure_4, obj);
}
