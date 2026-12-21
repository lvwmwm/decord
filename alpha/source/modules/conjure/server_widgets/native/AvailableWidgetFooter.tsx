// Module ID: 16228
// Function ID: 16229
// Name: AvailableWidgetFooter
// Dependencies: [19, 17, 5300, 5230, 5212, 7786, 21, 5299, 575, 504, 8545, 5827, 5879, 1114, 4434, 5499, 6023, 1418, 9088, 5736, 5841, 9648, 2]
// Exports: ServerWidgetAttribution, default

// Module 16228 (AvailableWidgetFooter)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import intl2 from "intl" /* 1114 */;
import _modDef4434 from "module_4434" /* 4434 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5736 */;
import Text_Text from "Text/Text" /* 5827 */;
import components_Button_Button from "components/Button/Button" /* 5841 */;
import showUserProfileActionSheetDefault from "showUserProfileActionSheet" /* 5879 */;
import Constants from "Constants" /* 7786 */;
import transitionToGuild from "transitionToGuild" /* 9088 */;
import PlusSmallIcon from "PlusSmallIcon" /* 9648 */;
import react from "react" /* 19 */;
import AccessibilityStore from "AccessibilityStore" /* 5300 */;
import GuildChannelStore from "GuildChannelStore" /* 5230 */;
import GuildMemberStore from "GuildMemberStore" /* 5212 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5299 */;
import size_mod from "module_2" /* 2 */;

let dependencyMap;

let metroImportAll;
let metroImportDefault;
let obj2;
let obj3;
let obj4;
let obj5;
let size;
function CreatorLine(creator) {
  let format;
  let name;
  let obj3;
  let v9Gdk53;
  creator = creator.creator;
  const guildId = creator.guildId;
  const member = creator.member;
  dependencyMap = undefined;
  let processColorStringsArray;
  let roleStyle;
  let tmp = creator;
  let tmp2 = dependencyMap;
  let obj = creator(504);
  const items = [roleStyle];
  const stateFromStores = obj.useStateFromStores(items, () => roleStyle.roleStyle);
  let tmp5 = null;
  const tmp4 = closure_10;
  if ("username" === stateFromStores) {
    let colorString;
    if (member != null) {
      colorString = member.colorString;
    }
    if (colorString == null) {
      colorString = null;
    }
    tmp5 = colorString;
  }
  dependencyMap = tmp4(tmp5);
  let colorStrings;
  const useProcessColorStringsArray = tmp(8545).useProcessColorStringsArray;
  const tmpResult = tmp(8545);
  if (member != null) {
    colorStrings = member.colorStrings;
  }
  processColorStringsArray = useProcessColorStringsArray(colorStrings);
  const tmpResult3 = tmp(8545);
  roleStyle = tmpResult3.useIsRoleStyleAndRoleColorsEligibleForERC(guildId, creator.id, stateFromStores, processColorStringsArray);
  const obj2 = {
    variant: "body-sm/normal",
    color: "text-subtle",
    lineClamp: 1,
    accessible: true,
    accessibilityRole: "link",
    onPress: function openCreator() {
      let id;
      const obj = { userId: creator.id, channelId: id };
      const tmp = showUserProfileActionSheetDefault;
      const defaultChannel = GuildChannelStore.getDefaultChannel(guildId);
      id = undefined;
      if (defaultChannel != null) {
        id = defaultChannel.id;
      }
      tmp(obj);
    },
    children: format(v9Gdk53, obj3)
  };
  let Text = tmp(5827).Text;
  const intl = tmp(1114).intl;
  format = intl.format;
  let nick;
  v9Gdk53 = guildId(4434)["9Gdk53"];
  const tmp10 = closure_7;
  if (member != null) {
    nick = member.nick;
  }
  if (nick == null) {
    const tmpResult4 = tmp(5499);
    nick = tmpResult4.getName(creator);
  }
  obj3 = {
    name: nick,
    creatorHook(children, arg1) {
      let tmp2;
      const obj = { variant: "body-sm/medium", style: name.name, gradientColors: tmp2, children };
      tmp2 = undefined;
      const Text = Text_Text.Text;
      const tmp = metroImportDefault;
      if (roleStyle) {
        tmp2 = processColorStringsArray;
      }
      return tmp(Text, obj, arg1);
    }
  };
  return tmp10(Text, obj2);
}
const View = react_native.View;
const CARD_PADDING = Constants.CARD_PADDING;
({ jsx: metroImportDefault, jsxs: metroImportAll } = Fragment);
let createStyles = createStyles_mod;
let obj = { footer: obj2, server: obj3, copy: obj4, attribution: obj5, avatar: size, lines: { flex: 1 } };
obj2 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8, marginHorizontal: -CARD_PADDING, marginBottom: -CARD_PADDING, marginTop: CARD_PADDING, paddingHorizontal: CARD_PADDING, paddingVertical: nativeDefault.space.PX_12, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE, borderTopWidth: 1, borderStyle: "dashed", borderTopColor: nativeDefault.colors.BORDER_SUBTLE };
createStyles = createStyles.createStyles;
obj3 = { minHeight: nativeDefault.space.PX_48 };
obj4 = { minHeight: nativeDefault.space.PX_48 };
obj5 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_12 };
size = { width: nativeDefault.space.PX_32, height: nativeDefault.space.PX_32, borderRadius: nativeDefault.radii.round, flexShrink: 0 };
let closure_9 = createStyles(obj);
createStyles = createStyles_mod;
let closure_10 = createStyles.createStyles((arg0) => {
  let TEXT_SUBTLE = arg0;
  if (arg0 == null) {
    TEXT_SUBTLE = nativeDefault.colors.TEXT_SUBTLE;
  }
  return { name: { color: TEXT_SUBTLE } };
});
size = size_mod;
const result = size.fileFinishedImporting("modules/conjure/server_widgets/native/AvailableWidgetFooter.tsx");

export default function AvailableWidgetFooter(arg0) {
  let adding;
  let children;
  let disabled;
  let intl;
  let items;
  let items1;
  let onAdd;
  let variant;
  ({ variant, children, onAdd, adding, disabled } = arg0);
  const tmp = closure_9();
  const obj = { style: items, children: items1 };
  items = [tmp.footer, tmp[variant]];
  items1 = [, ];
  const obj2 = { style: tmp.lines, children };
  items1[0] = metroImportDefault(View, obj2);
  const obj3 = { variant: "primary", size: "sm", icon: metroImportDefault(PlusSmallIcon.PlusSmallIcon, { size: "xs" }), text: intl.string(_modDef4434.j6ztO0), loading: adding, disabled, onPress: onAdd };
  const Button = components_Button_Button.Button;
  intl = intl2.intl;
  items1[1] = metroImportDefault(Button, obj3);
  return metroImportAll(View, obj);
};
export function ServerWidgetAttribution(guild) {
  let intl;
  let items2;
  let items3;
  let obj7;
  guild = guild.guild;
  const creator = guild.creator;
  const tmp = closure_9();
  let id;
  if (creator != null) {
    id = creator.id;
  }
  let obj = guild(504);
  const items = [GuildMemberStore];
  const items1 = [guild.id, id];
  const stateFromStores = obj.useStateFromStores(items, () => {
    let member = null;
    if (null != id) {
      member = GuildMemberStore.getMember(guild.id, tmp);
    }
    return member;
  }, items1);
  let obj2 = { style: tmp.attribution, children: items2 };
  let tmp9Result = null != creator;
  if (tmp9Result) {
    let guildMemberAvatarSource;
    let avatar;
    const tmp11 = id(6023);
    const tmp9 = closure_7;
    if (stateFromStores != null) {
      avatar = stateFromStores.avatar;
    }
    if (null != avatar) {
      const tmp3Result = guild(1418);
      guildMemberAvatarSource = tmp3Result.getGuildMemberAvatarSource(stateFromStores, creator);
    } else {
      guildMemberAvatarSource = creator.getAvatarSource(guild.id, false, 64);
    }
    const obj3 = { source: guildMemberAvatarSource, style: tmp.avatar, accessible: false, importantForAccessibility: "no-hide-descendants" };
    tmp9Result = tmp9(tmp11, obj3);
  }
  items2 = [tmp9Result, ];
  let tmp14 = null != creator;
  const obj4 = { style: tmp.lines, children: items3 };
  if (tmp14) {
    const obj5 = { creator, guildId: guild.id, member: stateFromStores };
    tmp14 = closure_7(CreatorLine, obj5);
  }
  items3 = [tmp14, ];
  const obj6 = {
    variant: "body-xs/normal",
    color: "text-subtle",
    lineClamp: 1,
    accessible: true,
    accessibilityRole: "link",
    onPress: function openServer() {
      const obj = transitionToGuild;
      obj.transitionToGuild(guild.id);
      const obj2 = ActionSheetActionCreatorsDefault;
      obj2.hideAllActionSheets();
    },
    children: intl.formatToPlainString(id(4434).CbSGXO, obj7)
  };
  const Text = tmp3(5827).Text;
  intl = tmp3(1114).intl;
  obj7 = {
    guildName: guild.name,
    serverHook(arg0) {
      return arg0;
    }
  };
  items3[1] = closure_7(Text, obj6);
  items2[1] = closure_8(View, obj4);
  return closure_8(View, obj2);
}
