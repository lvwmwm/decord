// Module ID: 16510
// Function ID: 16511
// Name: AvailableWidgetFooter
// Dependencies: [5, 19, 17, 5399, 5329, 5311, 7888, 21, 5398, 575, 504, 8645, 11356, 9925, 5490, 11357, 2128, 5926, 1114, 4499, 5978, 5599, 6122, 1419, 9204, 5835, 5940, 9766, 2]
// Exports: ServerWidgetAttribution, default

// Module 16510 (AvailableWidgetFooter)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import intl2 from "intl" /* 1114 */;
import _modDef4499 from "module_4499" /* 4499 */;
import utils_FunctionUtils from "utils/FunctionUtils" /* 5490 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5835 */;
import Text_Text from "Text/Text" /* 5926 */;
import components_Button_Button from "components/Button/Button" /* 5940 */;
import showUserProfileActionSheetDefault from "showUserProfileActionSheet" /* 5978 */;
import Constants from "Constants" /* 7888 */;
import transitionToGuild from "transitionToGuild" /* 9204 */;
import PlusSmallIcon from "PlusSmallIcon" /* 9766 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import react from "react" /* 19 */;
import AccessibilityStore from "AccessibilityStore" /* 5399 */;
import GuildChannelStore from "GuildChannelStore" /* 5329 */;
import GuildMemberStore from "GuildMemberStore" /* 5311 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size_mod from "module_2" /* 2 */;

let c0, c1, dependencyMap;

let c10;
let c9;
let obj2;
let obj3;
let obj4;
let obj5;
let size;
function CreatorLine(creator) {
  let Text2;
  let closure_2;
  let nick;
  let obj3;
  let roleStyle;
  let tmp14;
  creator = creator.creator;
  const guildId = creator.guildId;
  const member = creator.member;
  dependencyMap = undefined;
  function openConjure() {
    let obj = utils_FunctionUtils;
    obj.ignoreErrors((async (arg0, value) => {
      let v3;
      if (c0 === 2) {
        c0 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp2 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj2 = { value, done: true };
          return obj2;
        } else {
          return { value: "JSON", done: null };
        }
      } else {
        try {
          c0 = 2;
          if (0 === c1) {
            if (arg0 === 1) {
              c0 = 3;
              throw value;
            } else if (arg0 === 2) {
              c0 = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              c1 = 1;
              c0 = 1;
              const obj4 = { value: c0(paths[16])(paths[15], paths.paths), done: false };
              return obj4;
            }
          } else if (arg0 === 1) {
            c0 = 3;
            throw value;
          } else if (arg0 === 2) {
            c0 = 3;
            const obj = { value, done: true };
            return obj;
          } else {
            value.default({ surface: "profile_widget", guildId: null });
            c0 = 3;
            return { value: "JSON", done: null };
          }
        } catch (tmp7) {
          c0 = 3;
          throw tmp7;
        }
      }
    })());
  }
  let tmp = creator;
  const tmp2 = dependencyMap;
  let obj = creator(504);
  const items = [AccessibilityStore];
  const stateFromStores = obj.useStateFromStores(items, () => roleStyle.roleStyle);
  let tmp5 = null;
  const tmp4 = closure_12;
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
  const tmp4Result = tmp4(tmp5);
  let tmpResult = tmp(8645);
  let colorStrings;
  const useProcessColorStringsArray = tmpResult.useProcessColorStringsArray;
  if (member != null) {
    colorStrings = member.colorStrings;
  }
  const processColorStringsArray = useProcessColorStringsArray(colorStrings);
  const tmpResult4 = tmp(8645);
  const isRoleStyleAndRoleColorsEligibleForERC = tmpResult4.useIsRoleStyleAndRoleColorsEligibleForERC(guildId, creator.id, stateFromStores, processColorStringsArray);
  const tmp12 = guildId(11356)(null, "AvailableWidgetFooter");
  const tmpResult5 = tmp(9925);
  dependencyMap = tmpResult5.useIsConjureMobileEnabled(tmp12, "AvailableWidgetFooter");
  const Text = tmp(5926).Text;
  const intl = tmp(1114).intl;
  const format = intl.format;
  let obj2 = {
    conjureHook(children, arg1) {
      let tmpResult;
      if (closure_2) {
        const obj2 = { variant: "body-sm/normal", color: "text-subtle", accessibilityRole: "button", onPress: openConjure, children };
        tmpResult = tmp(Text_Text.Text, obj2, arg1);
      } else {
        const obj = { children };
        tmpResult = tmp(react.Fragment, obj, arg1);
      }
      return tmpResult;
    },
    name: closure_9(Text2, obj3, "name")
  };
  const j0iDW9 = guildId(4499).j0iDW9;
  obj3 = {
    variant: "body-sm/medium",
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
    style: tmp4Result.name,
    gradientColors: tmp14,
    children: nick
  };
  tmp14 = undefined;
  Text2 = tmp(5926).Text;
  if (isRoleStyleAndRoleColorsEligibleForERC) {
    tmp14 = processColorStringsArray;
  }
  nick = undefined;
  if (member != null) {
    nick = member.nick;
  }
  if (nick == null) {
    const tmpResult6 = tmp(5599);
    nick = tmpResult6.getName(creator);
  }
  let obj4 = { variant: "body-sm/normal", color: "text-subtle", lineClamp: 1, children: format(j0iDW9, obj2) };
  return closure_9(Text, obj4);
}
const View = react_native.View;
const CARD_PADDING = Constants.CARD_PADDING;
({ jsx: c9, jsxs: c10 } = Fragment);
let createStyles = createStyles_mod;
let obj = { footer: obj2, server: obj3, copy: obj4, attribution: obj5, avatar: size, lines: { flex: 1 } };
obj2 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8, marginHorizontal: -CARD_PADDING, marginBottom: -CARD_PADDING, marginTop: CARD_PADDING, paddingHorizontal: CARD_PADDING, paddingVertical: nativeDefault.space.PX_12, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE, borderTopWidth: 1, borderStyle: "dashed", borderTopColor: nativeDefault.colors.BORDER_SUBTLE };
createStyles = createStyles.createStyles;
obj3 = { minHeight: nativeDefault.space.PX_48 };
obj4 = { minHeight: nativeDefault.space.PX_48 };
obj5 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_12 };
size = { width: nativeDefault.space.PX_32, height: nativeDefault.space.PX_32, borderRadius: nativeDefault.radii.round, flexShrink: 0 };
let closure_11 = createStyles(obj);
createStyles = createStyles_mod;
let closure_12 = createStyles.createStyles((arg0) => {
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
  const tmp = closure_11();
  const obj = { style: items, children: items1 };
  items = [tmp.footer, tmp[variant]];
  items1 = [, ];
  const obj2 = { style: tmp.lines, children };
  items1[0] = React4(View, obj2);
  const obj3 = { variant: "primary", size: "sm", icon: React4(PlusSmallIcon.PlusSmallIcon, { size: "xs" }), text: intl.string(_modDef4499.j6ztO0), loading: adding, disabled, onPress: onAdd };
  const Button = components_Button_Button.Button;
  intl = intl2.intl;
  items1[1] = React4(Button, obj3);
  return authStore(View, obj);
};
export function ServerWidgetAttribution(guild) {
  let intl;
  let items2;
  let items3;
  let obj7;
  guild = guild.guild;
  const creator = guild.creator;
  const tmp = closure_11();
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
    const tmp11 = id(6122);
    const tmp9 = closure_9;
    if (stateFromStores != null) {
      avatar = stateFromStores.avatar;
    }
    if (null != avatar) {
      const tmp3Result = guild(1419);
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
    tmp14 = closure_9(CreatorLine, obj5);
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
    children: intl.formatToPlainString(id(4499).CbSGXO, obj7)
  };
  const Text = tmp3(5926).Text;
  intl = tmp3(1114).intl;
  obj7 = {
    guildName: guild.name,
    serverHook(arg0) {
      return arg0;
    }
  };
  items3[1] = closure_9(Text, obj6);
  items2[1] = closure_10(View, obj4);
  return closure_10(View, obj2);
}
