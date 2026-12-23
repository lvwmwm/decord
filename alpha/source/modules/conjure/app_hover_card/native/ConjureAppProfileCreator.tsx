// Module ID: 12873
// Function ID: 12874
// Name: ConjureAppProfileCreator
// Dependencies: [19, 17, 5399, 5311, 21, 5398, 575, 504, 6712, 9564, 8645, 5598, 1114, 4499, 5977, 1189, 5925, 2]
// Exports: default

// Module 12873 (ConjureAppProfileCreator)
import nativeDefault from "native" /* 575 */;
import showUserProfileActionSheetDefault from "showUserProfileActionSheet" /* 5977 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import AccessibilityStore from "AccessibilityStore" /* 5399 */;
import GuildMemberStore from "GuildMemberStore" /* 5311 */;
import Fragment_mod from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

let c9;
let closure_4;
let hasOwnProperty;
let metroImportAll;
let obj2;
let obj3;
({ Pressable: closure_4, View: hasOwnProperty } = react_native);
let Fragment = Fragment_mod;
({ jsx: metroImportAll, jsxs: c9 } = Fragment);
let createStyles = createStyles_mod;
let obj = { footer: obj2, creator: obj3, text: { flexShrink: 1 } };
obj2 = { marginTop: nativeDefault.space.PX_16, borderTopWidth: 1, borderTopColor: nativeDefault.colors.BORDER_SUBTLE };
createStyles = createStyles.createStyles;
obj3 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8, paddingVertical: nativeDefault.space.PX_12 };
let closure_10 = createStyles(obj);
const result = size.fileFinishedImporting("modules/conjure/app_hover_card/native/ConjureAppProfileCreator.tsx");

export default function ConjureAppProfileCreator(creator) {
  let ThorDA;
  let format;
  let intl;
  let items3;
  let obj12;
  let obj13;
  let obj5;
  let roleStyle;
  let showDivider;
  let tmp18;
  let tmp19;
  let tmp23;
  creator = creator.creator;
  const guildId = creator.guildId;
  ({ onClose: dependencyMap, showDivider } = creator);
  if (showDivider === undefined) {
    showDivider = true;
  }
  const tmp = creator;
  let obj = creator(504);
  const items = [AccessibilityStore];
  const stateFromStores = obj.useStateFromStores(items, () => roleStyle.roleStyle);
  const items1 = [GuildMemberStore];
  const items2 = [guildId, creator.id];
  const obj2 = creator(504);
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
  const obj3 = { userId: creator.id, guildId };
  const tmp8 = guildId(6712)(obj3);
  const tmpResult = tmp(9564);
  const displayNameStylesFont = tmpResult.useDisplayNameStylesFont({ displayNameStyles: tmp8 });
  const tmpResult4 = tmp(8645);
  const processColorStringsArray = tmpResult4.useProcessColorStringsArray(colorStrings);
  const tmpResult5 = tmp(8645);
  const isRoleStyleAndRoleColorsEligibleForERC = tmpResult5.useIsRoleStyleAndRoleColorsEligibleForERC(guildId, creator.id, stateFromStores, processColorStringsArray);
  const tmp12 = closure_10();
  let nick;
  if (stateFromStores1 != null) {
    nick = stateFromStores1.nick;
  }
  if (nick == null) {
    const tmpResult6 = tmp(5598);
    nick = tmpResult6.getName(creator);
  }
  let footer;
  const tmp15 = closure_5;
  if (showDivider) {
    footer = tmp12.footer;
  }
  const obj4 = { style: footer, children: closure_9(tmp18, obj5) };
  obj5 = {
    style: tmp12.creator,
    accessibilityRole: "button",
    accessibilityLabel: intl.formatToPlainString(guildId(4499).ThorDA, { name: nick }),
    onPress() {
      dependencyMap();
      const obj = { userId: creator.id };
      showUserProfileActionSheetDefault(obj);
    },
    children: items3
  };
  intl = tmp(1114).intl;
  const obj6 = { user: creator, guildId: tmp19, size: tmp(1189).AvatarSizes.XSMALL, accessible: false };
  const Avatar = tmp(1189).Avatar;
  items3 = [closure_8(Avatar, obj6), ];
  const obj7 = { variant: "body-sm/normal", color: "text-subtle", lineClamp: 1, style: tmp12.text, children: format(ThorDA, obj12) };
  const Text = tmp(5925).Text;
  const intl2 = tmp(1114).intl;
  format = intl2.format;
  let tmp14Result = "dot" === stateFromStores;
  ThorDA = tmp7(4499).ThorDA;
  const Fragment = react.Fragment;
  tmp18 = closure_4;
  tmp19 = guildId;
  if (tmp14Result) {
    tmp14Result = null != colorString;
  }
  if (tmp14Result) {
    const obj8 = { color: colorString, colors: colorStrings, guildId, size: "small" };
    const RoleDot = tmp(1189).RoleDot;
    tmp14Result = tmp14(RoleDot, obj8);
  }
  const items4 = [tmp14Result, ];
  let tmp21 = "username" === stateFromStores;
  const Text2 = tmp(5925).Text;
  if (tmp21) {
    tmp21 = null != colorString;
  }
  if (tmp21) {
    tmp21 = { color: colorString };
    const obj9 = { color: colorString };
  }
  const items5 = [tmp21, ];
  let tmp22 = null != displayNameStylesFont;
  if (tmp22) {
    tmp22 = { fontFamily: displayNameStylesFont };
    const obj10 = { fontFamily: displayNameStylesFont };
  }
  const obj11 = { variant: "body-sm/normal", color: "text-strong", style: items5, gradientColors: tmp23, children: nick };
  items5[1] = tmp22;
  tmp23 = undefined;
  if (isRoleStyleAndRoleColorsEligibleForERC) {
    tmp23 = processColorStringsArray;
  }
  obj12 = { name: closure_9(Fragment, obj13, "name") };
  obj13 = { children: items4 };
  items4[1] = closure_8(Text2, obj11);
  items3[1] = closure_8(Text, obj7);
  return closure_8(tmp15, obj4);
};
