// Module ID: 7657
// Function ID: 7658
// Name: UserProfileRolesCard
// Dependencies: [19, 17, 5116, 5110, 1071, 21, 5204, 575, 7658, 1257, 5752, 7659, 5028, 7661, 5915, 1113, 7660, 7666, 7675, 5725, 7677, 6826, 504, 5114, 7678, 2]
// Exports: default

// Module 7657 (UserProfileRolesCard)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import GuildRoleUtils from "GuildRoleUtils" /* 5114 */;
import Text_Text from "Text/Text" /* 5725 */;
import LinearGradientDefault from "LinearGradient" /* 5752 */;
import ToastUtils from "ToastUtils" /* 5915 */;
import useRoleGradient from "useRoleGradient" /* 7658 */;
import ClipboardUtils from "ClipboardUtils" /* 7661 */;
import VerifiedRoleIconDefault from "VerifiedRoleIcon" /* 7675 */;
import RoleIconDefault from "RoleIcon" /* 7677 */;
import react from "react" /* 19 */;
import GuildMemberStore from "GuildMemberStore" /* 5116 */;
import GuildRoleStore from "GuildRoleStore" /* 5110 */;
import Constants from "Constants" /* 1071 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5204 */;
import size_mod from "module_2" /* 2 */;

let c10;
let c9;
let metroImportAll;
let metroImportDefault;
let obj2;
let size;
let tmp2;
let unpackModuleId;
const GlobalUtils = tmp2(1257);
function RoleDot(guildId) {
  let color;
  let role;
  ({ role, color } = guildId);
  guildId = guildId.guildId;
  const tmp = closure_12();
  const obj = useRoleGradient;
  const featureCheckedRoleColorStringsForRole = obj.useFeatureCheckedRoleColorStringsForRole(guildId, role, role.colorStrings);
  if (null != featureCheckedRoleColorStringsForRole) {
    const primaryColor = featureCheckedRoleColorStringsForRole.primaryColor;
    const items = [primaryColor, , , ];
    ({ secondaryColor: arr2[1], tertiaryColor: arr2[2] } = featureCheckedRoleColorStringsForRole);
    items[3] = primaryColor;
    const found = items.filter(GlobalUtils.isNotNullish);
    const obj2 = { colors: found, start: { x: 0, y: 0 }, end: { x: 1, y: 0 }, style: tmp.roleDot };
    return React4(LinearGradientDefault, obj2);
  } else {
    const items1 = [tmp.roleDot, ];
    const tmp5 = React4;
    const tmp6 = View;
    if (color == null) {
      color = metroImportDefault;
    }
    const obj3 = { style: items1 };
    const obj4 = { backgroundColor: color };
    items1[1] = obj4;
    return tmp5(tmp6, obj3);
  }
}
class RoleItem {
  constructor(role) {
    let intl;
    let tmp10;
    let tmp11Result;
    let tmp2;
    role = role.role;
    const guildId = role.guildId;
    let name;
    let colorString;
    let roleIconProps;
    let closure_5;
    let tmp = closure_12();
    if (role.name.length <= closure_8) {
      name = role.name;
    } else {
      const name1 = role.name;
      const tmp3 = globalThis;
      const _HermesInternal = HermesInternal;
      name = "" + name1.slice(0, tmp2) + "...";
    }
    if (colorString == null) {
      colorString = role.colorString;
    }
    let tmp4 = role;
    let obj = role(name[11]);
    let obj2 = { guildId, roleId: role.id, size: 12 };
    roleIconProps = obj.useRoleIconProps(obj2);
    const tags = role.tags;
    let guild_connections;
    if (tags != null) {
      guild_connections = tags.guild_connections;
    }
    function renderContent() {
      let tmp10;
      let tmp3Result;
      let tmp7;
      const tmp = unpackModuleId;
      const tmp2 = authStore;
      if (closure_5) {
        const obj2 = { roleId: role.id, guildId, roleColor: colorString, size: 12, displayRoleIcon: false };
        colorString = undefined;
        const tmp13 = VerifiedRoleIconDefault;
        if (role != null) {
          colorString = role.colorString;
        }
        tmp3Result = tmp3(tmp13, obj2);
        tmp10 = tmp3;
      } else {
        const obj = { role, guildId, color: tmp7 };
        tmp3Result = tmp3(RoleDot, obj);
        tmp10 = tmp3;
        tmp7 = colorString;
      }
      const children = [tmp3Result, , ];
      const obj3 = { variant: "body-xs/medium", children: name };
      children[1] = tmp10(Text_Text.Text, obj3);
      let tmp10Result = null;
      if (null != roleIconProps) {
        const obj4 = { layout: "pill" };
        const tmp21 = RoleIconDefault;
        const merged = Object.assign(tmp18);
        tmp10Result = tmp10(tmp21, obj4);
      }
      children[2] = tmp10Result;
      return tmp(tmp2, { children });
    }
    closure_5 = undefined !== guild_connections;
    const DeveloperMode = tmp4(tmp5[12]).DeveloperMode;
    let items = [role.id, name];
    const setting = DeveloperMode.useSetting();
    const items1 = [role, name, roleIconProps];
    const callback = colorString.useCallback(() => {
      const obj = ClipboardUtils;
      obj.copy(role.id);
      const obj2 = ToastUtils;
      obj2.roleIdCopied(name);
    }, items);
    if (setting) {
      let obj3 = { onPress: callback, onLongPress: tmp10, accessibilityRole: "button", accessibilityLabel: name, accessibilityHint: intl.string(tmp4(tmp5[15]).t.sMsaLg), style: tmp.role, children: renderContent() };
      const PressableHighlight = tmp4(tmp5[21]).PressableHighlight;
      intl = tmp4(tmp5[15]).intl;
      tmp11Result = tmp11(PressableHighlight, obj3);
    } else {
      let obj4 = { style: tmp.role, children: renderContent() };
      tmp11Result = tmp11(roleIconProps, obj4);
    }
    return tmp11Result;
  }
}
class RolesList {
  constructor(guildMemberRoleIds) {
    guildMemberRoleIds = guildMemberRoleIds.guildMemberRoleIds;
    const guildId = guildMemberRoleIds.guildId;
    const tmp = closure_12();
    let obj = guildMemberRoleIds(504);
    const items = [GuildRoleStore];
    const items1 = [guildMemberRoleIds, guildId];
    const stateFromStoresArray = obj.useStateFromStoresArray(items, () => {
      const manyRoles = GuildRoleStore.getManyRoles(guildId, guildMemberRoleIds);
      return manyRoles.sort(GuildRoleUtils.compareGuildRoles);
    }, items1);
    let tmp2 = null;
    if (0 !== stateFromStoresArray.length) {
      const obj2 = {
        style: tmp.roleContainer,
        children: stateFromStoresArray.map((role) => {
            const obj = { role, guildId };
            return React4(RoleItem, obj, role.id);
          })
      };
      tmp2 = closure_9(View, obj2);
    }
    return tmp2;
  }
}
const View = react_native.View;
({ DEFAULT_ROLE_COLOR_HEX: metroImportDefault, MAX_VISUAL_ROLE_LENGTH: metroImportAll } = Constants);
({ jsx: c9, Fragment: c10, jsxs: unpackModuleId } = Fragment);
let createStyles = createStyles_mod;
let obj = { roleContainer: { flexDirection: "row", gap: 8, flexWrap: "wrap" }, role: obj2, roleDot: size };
obj2 = { flexDirection: "row", alignItems: "center", columnGap: 4, padding: 6, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_MUTED, borderRadius: nativeDefault.radii.sm };
createStyles = createStyles.createStyles;
size = { borderRadius: nativeDefault.radii.round, height: 12, width: 12 };
const authStore2 = createStyles(obj);
size = size_mod;
let result = size.fileFinishedImporting("modules/user_profile/native/UserProfileRolesCard.tsx");

export default function UserProfileRolesCard(userId) {
  let intl;
  let obj3;
  userId = userId.userId;
  const guildId = userId.guildId;
  const style = userId.style;
  const items = [GuildMemberStore];
  const items1 = [userId, guildId];
  const obj = userId(504);
  const stateFromStores = obj.useStateFromStores(items, () => GuildMemberStore.getMember(guildId, userId), items1);
  let roles;
  if (stateFromStores != null) {
    roles = stateFromStores.roles;
  }
  if (roles == null) {
    roles = [];
  }
  let tmp4 = null;
  if (0 !== roles.length) {
    const obj2 = { title: intl.string(userId(1113).t["LPJmL/"]), style, children: closure_9(RolesList, obj3) };
    const tmp7 = guildId(7678);
    intl = tmp(1113).intl;
    obj3 = { guildId, guildMemberRoleIds: roles };
    tmp4 = closure_9(tmp7, obj2);
  }
  return tmp4;
};
export { RoleItem };
export { RolesList };
