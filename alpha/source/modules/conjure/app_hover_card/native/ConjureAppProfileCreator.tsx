// Module ID: 11359
// Function ID: 11360
// Name: ConjureAppProfileCreator
// Dependencies: [19, 17, 5399, 5311, 21, 5398, 575, 504, 6713, 9568, 8646, 5599, 1189, 5926, 1114, 4499, 5978, 11360, 9927, 11361, 11559, 2]
// Exports: ConjureAppOriginalCreator, default

// Module 11359 (ConjureAppProfileCreator)
import nativeDefault from "native" /* 575 */;
import _modDef4499 from "module_4499" /* 4499 */;
import showUserProfileActionSheetDefault from "showUserProfileActionSheet" /* 5978 */;
import useDisplayNameStylesDefault from "useDisplayNameStyles" /* 6713 */;
import openConjureContextualComposerDefault from "openConjureContextualComposer" /* 11361 */;
import conjureContextualComposerSurface from "conjureContextualComposerSurface" /* 11559 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import AccessibilityStore from "AccessibilityStore" /* 5399 */;
import GuildMemberStore from "GuildMemberStore" /* 5311 */;
import Fragment_mod from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, importDefault;

let c10;
let c9;
let closure_4;
let hasOwnProperty;
let metroImportAll;
let obj2;
let obj3;
let obj4;
let obj5;
let obj6;
function useStyledCreatorName(creator, guildId, arg2) {
  let Fragment;
  let items4;
  let obj9;
  let roleStyle;
  let tmp14;
  let tmp20;
  _require = creator;
  const tmp = guildId;
  importDefault = guildId;
  let str = arg2;
  if (arg2 === undefined) {
    str = "body-sm/medium";
  }
  const items = [AccessibilityStore];
  const tmp2 = closure_12();
  const obj = require("get initialized");
  const stateFromStores = obj.useStateFromStores(items, () => roleStyle.roleStyle);
  const items1 = [GuildMemberStore];
  const items2 = [tmp, creator.id];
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
  const tmp9 = useDisplayNameStylesDefault(obj3);
  const tmp3Result = require("useDisplayNameStylesFont");
  const displayNameStylesFont = tmp3Result.useDisplayNameStylesFont({ displayNameStyles: tmp9 });
  const tmp3Result4 = require("enhanced_role_colors/EnhancedRoleColorUtils");
  const processColorStringsArray = tmp3Result4.useProcessColorStringsArray(colorStrings);
  let nick;
  const tmp3Result5 = require("enhanced_role_colors/EnhancedRoleColorUtils");
  const isRoleStyleAndRoleColorsEligibleForERC = tmp3Result5.useIsRoleStyleAndRoleColorsEligibleForERC(tmp, creator.id, stateFromStores, processColorStringsArray);
  if (stateFromStores1 != null) {
    nick = stateFromStores1.nick;
  }
  if (nick == null) {
    const tmp3Result6 = require("UserUtils");
    nick = tmp3Result6.getName(creator);
  }
  let tmp16Result = "dot" === stateFromStores;
  const obj4 = { name: nick, styledName: tmp14(Fragment, obj9, "name") };
  Fragment = react.Fragment;
  tmp14 = closure_9;
  if (tmp16Result) {
    tmp16Result = null != colorString;
  }
  if (tmp16Result) {
    const obj5 = { color: colorString, colors: colorStrings, guildId: tmp, size: "small" };
    const RoleDot = tmp3(1189).RoleDot;
    tmp16Result = closure_8(RoleDot, obj5);
  }
  const items3 = [tmp16Result, ];
  const obj6 = { variant: str, color: "text-strong", lineClamp: 1, style: items4, gradientColors: tmp20, children: nick };
  items4 = [tmp2.nameText, , ];
  let tmp18 = "username" === stateFromStores;
  const Text = tmp3(5926).Text;
  const tmp17 = closure_8;
  if (tmp18) {
    tmp18 = null != colorString;
  }
  if (tmp18) {
    tmp18 = { color: colorString };
    const obj7 = { color: colorString };
  }
  items4[1] = tmp18;
  let tmp19 = null != displayNameStylesFont;
  if (tmp19) {
    tmp19 = { fontFamily: displayNameStylesFont };
    const obj8 = { fontFamily: displayNameStylesFont };
  }
  items4[2] = tmp19;
  tmp20 = undefined;
  if (isRoleStyleAndRoleColorsEligibleForERC) {
    tmp20 = processColorStringsArray;
  }
  obj9 = { children: items3 };
  items3[1] = tmp17(Text, obj6);
  return obj4;
}
function CreatorAttributionRow(creator) {
  let Avatar;
  let guildId;
  let introGuildId;
  let items2;
  let items4;
  let name;
  let obj3;
  let obj7;
  let styledName;
  let tmp12Result;
  let tmp12Result2;
  let tmp14;
  creator = creator.creator;
  ({ guildId, introGuildId } = creator);
  const surface = creator.surface;
  const onClose = creator.onClose;
  let rowWithDivider = creator.showDivider;
  const disableProfilePress = creator.disableProfilePress;
  const tmp = closure_12();
  let tmp2 = introGuildId;
  const tmp4 = introGuildId(surface[17])(introGuildId, ConjureAppProfileCreator_str);
  let obj = creator(surface[18]);
  const items = [creator.id, onClose];
  const isConjureMobileEnabled = obj.useIsConjureMobileEnabled(tmp4, ConjureAppProfileCreator_str);
  const items1 = [introGuildId, surface];
  const callback = onClose.useCallback(() => {
    if (onClose != null) {
      tmp();
    }
    const obj = { userId: creator.id };
    showUserProfileActionSheetDefault(obj);
  }, items);
  const callback1 = onClose.useCallback(() => {
    let result = surface;
    const tmp2 = openConjureContextualComposerDefault;
    if (surface == null) {
      const obj = conjureContextualComposerSurface;
      result = obj.defaultConjureContextualComposerSurface(introGuildId);
    }
    const obj2 = { surface: result, guildId: introGuildId };
    tmp2(obj2);
  }, items1);
  let obj2 = { style: tmp.avatar, children: closure_8(Avatar, obj3) };
  ({ name, styledName } = useStyledCreatorName(creator, guildId, "body-xs/medium"));
  obj3 = { user: creator, guildId: tmp14, size: creator(surface[12]).AvatarSizes.SIZE_16, accessible: false };
  useStyledCreatorName(creator, guildId, "body-xs/medium");
  Avatar = creator(surface[12]).Avatar;
  const obj4 = { children: items2 };
  items2 = [closure_8(closure_5, obj2), styledName];
  const tmp10Result = closure_9(closure_10, obj4);
  const intl = tmp5(tmp3[14]).intl;
  const stringResult = intl.string(tmp2(surface[15]).RfW4Z7);
  const items3 = [tmp.row, ];
  tmp14 = guildId;
  if (rowWithDivider) {
    rowWithDivider = tmp.rowWithDivider;
  }
  const obj5 = { style: items3, children: items4 };
  items3[1] = rowWithDivider;
  if (isConjureMobileEnabled) {
    const obj6 = { style: tmp.label, accessibilityRole: "button", accessibilityLabel: stringResult, onPress: callback1, children: closure_8(creator(surface[13]).Text, obj7) };
    obj7 = { variant: "body-xs/normal", color: "text-subtle", lineClamp: 1, children: stringResult };
    tmp12Result = tmp12(closure_4, obj6);
  } else {
    const obj8 = { variant: "body-xs/normal", color: "text-subtle", lineClamp: 1, style: tmp.label, children: stringResult };
    tmp12Result = tmp12(tmp5(tmp3[13]).Text, obj8);
  }
  items4 = [tmp12Result, ];
  if (disableProfilePress) {
    const obj9 = { style: tmp.creator, children: tmp10Result };
    tmp12Result2 = tmp12(tmp13, obj9);
  } else {
    const obj10 = { style: tmp.creator, accessibilityRole: "button", accessibilityLabel: name, onPress: callback, children: tmp10Result };
    tmp12Result2 = tmp12(closure_4, obj10);
  }
  items4[1] = tmp12Result2;
  return closure_9(closure_5, obj5);
}
({ Pressable: closure_4, View: hasOwnProperty } = react_native);
let Fragment = Fragment_mod;
({ jsx: metroImportAll, jsxs: c9, Fragment: c10 } = Fragment);
const ConjureAppProfileCreator_str = "ConjureAppProfileCreator";
let createStyles = createStyles_mod;
let obj = { footer: obj2, row: obj3, rowWithDivider: obj4, label: { flexShrink: 0 }, creator: obj5, avatar: { flexShrink: 0 }, nameText: { flexShrink: 1 }, originalRow: obj6, text: { flexShrink: 1 } };
obj2 = { marginTop: nativeDefault.space.PX_16, borderTopWidth: 1, borderTopColor: nativeDefault.colors.BORDER_SUBTLE };
createStyles = createStyles.createStyles;
obj3 = { flexDirection: "row", flexWrap: "wrap", alignItems: "center", columnGap: nativeDefault.space.PX_6, rowGap: 0 };
obj4 = { paddingVertical: nativeDefault.space.PX_12 };
obj5 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4, maxWidth: "100%", flexShrink: 1 };
obj6 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_6 };
let closure_12 = createStyles(obj);
let result = size.fileFinishedImporting("modules/conjure/app_hover_card/native/ConjureAppProfileCreator.tsx");

export default function ConjureAppProfileCreator(surface) {
  let creator;
  let guildId;
  let introGuildId;
  let obj4;
  let obj6;
  let obj7;
  let onClose;
  let showDivider;
  let tmp16Result;
  ({ creator, guildId, introGuildId } = surface);
  if (introGuildId === undefined) {
    introGuildId = guildId;
  }
  surface = surface.surface;
  ({ showDivider, onClose } = surface);
  if (showDivider === undefined) {
    showDivider = true;
  }
  let flag = surface.disableProfilePress;
  if (flag === undefined) {
    flag = false;
  }
  let flag2 = surface.showFallback;
  if (flag2 === undefined) {
    flag2 = false;
  }
  const tmp = closure_12();
  let tmp2 = surface;
  let tmp6 = null == creator;
  const tmp4 = surface(11360);
  const tmp5 = ConjureAppProfileCreator_str;
  if (tmp6) {
    tmp6 = flag2;
  }
  tmp4(introGuildId, tmp5, tmp6);
  introGuildId(9927);
  if (null == creator) {
    if (flag2) {
      const intl = tmp8(1114).intl;
      const stringResult = intl.string(tmp2(4499).BUJbp3);
      let footer;
      if (showDivider) {
        footer = tmp.footer;
      }
      let obj2 = { style: footer, children: tmp16Result };
      if (tmp10) {
        const items = [tmp.row, ];
        const tmp21 = closure_4;
        if (showDivider) {
          showDivider = tmp.rowWithDivider;
        }
        items[1] = showDivider;
        const obj3 = {
          style: items,
          accessibilityRole: "button",
          accessibilityLabel: stringResult,
          onPress() {
                  let result = surface;
                  const tmp2 = openConjureContextualComposerDefault;
                  if (surface == null) {
                    const obj = conjureContextualComposerSurface;
                    result = obj.defaultConjureContextualComposerSurface(introGuildId);
                  }
                  const obj2 = { surface: result, guildId: introGuildId };
                  tmp2(obj2);
                },
          children: closure_8(introGuildId(5926).Text, obj4)
        };
        obj4 = { variant: "body-xs/normal", color: "text-subtle", lineClamp: 1, style: tmp.text, children: stringResult };
        tmp16Result = tmp16(tmp21, obj3);
      } else {
        const items1 = [tmp.row, ];
        const tmp19 = showDivider && tmp.rowWithDivider;
        items1[1] = tmp19;
        const obj5 = { style: items1, children: closure_8(introGuildId(5926).Text, obj6) };
        obj6 = { variant: "body-xs/normal", color: "text-subtle", lineClamp: 1, style: tmp.text, children: stringResult };
        tmp16Result = tmp16(tmp17, obj5);
      }
      return closure_8(closure_5, obj2);
    } else {
      return null;
    }
  } else {
    let footer1;
    const tmp12 = closure_5;
    if (showDivider) {
      footer1 = tmp.footer;
    }
    let obj = { style: footer1, children: closure_8(CreatorAttributionRow, obj7) };
    obj7 = { creator, guildId, introGuildId, surface, onClose, disableProfilePress: flag, showDivider };
    return closure_8(tmp12, obj);
  }
};
export { useStyledCreatorName };
export function ConjureAppOriginalCreator(originalCreator) {
  let disableProfilePress;
  let guildId;
  let intl;
  let intl2;
  let items;
  let name;
  let obj6;
  let styledName;
  let tmp5Result;
  let tmp8;
  originalCreator = originalCreator.originalCreator;
  ({ guildId, onClose: importDefault, disableProfilePress } = originalCreator);
  if (disableProfilePress === undefined) {
    disableProfilePress = false;
  }
  const tmp = closure_12();
  ({ name, styledName } = useStyledCreatorName(originalCreator, guildId));
  const tmp2 = useStyledCreatorName(originalCreator, guildId);
  let obj = { user: originalCreator, guildId: tmp8, size: originalCreator(1189).AvatarSizes.XXSMALL, accessible: false };
  const Avatar = originalCreator(1189).Avatar;
  const obj2 = { children: items };
  items = [closure_8(Avatar, obj), ];
  const obj3 = { variant: "body-sm/normal", color: "text-subtle", lineClamp: 1, style: tmp.text, children: intl.format(_modDef4499.Lx1r08, { name: styledName }) };
  const Text = tmp6(5926).Text;
  intl = tmp6(1114).intl;
  items[1] = closure_8(Text, obj3);
  const tmp3Result = closure_9(closure_10, obj2);
  tmp8 = guildId;
  if (disableProfilePress) {
    const obj4 = { style: tmp.originalRow, children: tmp3Result };
    tmp5Result = tmp5(closure_5, obj4);
  } else {
    const obj5 = {
      style: tmp.originalRow,
      accessibilityRole: "button",
      accessibilityLabel: intl2.formatToPlainString(_modDef4499.Lx1r08, obj6),
      onPress() {
          importDefault();
          const obj = { userId: originalCreator.id };
          showUserProfileActionSheetDefault(obj);
        },
      children: tmp3Result
    };
    intl2 = tmp6(1114).intl;
    obj6 = { name };
    tmp5Result = tmp5(closure_4, obj5);
  }
  return tmp5Result;
}
