// Module ID: 13385
// Function ID: 13386
// Name: ChannelAccessInfo
// Dependencies: [19, 17, 5055, 5100, 5094, 21, 5188, 575, 1113, 504, 9131, 1257, 5710, 6811, 12081, 1188, 5244, 13384, 6759, 9163, 9161, 13386, 2]
// Exports: default

// Module 13385 (ChannelAccessInfo)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import intl5 from "intl" /* 1113 */;
import GlobalUtils from "GlobalUtils" /* 1257 */;
import GuildRecord from "GuildRecord" /* 5055 */;
import ChannelPermissionsUtils from "ChannelPermissionsUtils" /* 9131 */;
import channel_permissions_ChannelPermissionsUtils from "channel_permissions/ChannelPermissionsUtils" /* 12081 */;
import react from "react" /* 19 */;
import GuildMemberStore from "GuildMemberStore" /* 5100 */;
import GuildRoleStore from "GuildRoleStore" /* 5094 */;
import Fragment_mod from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5188 */;
import size from "module_2" /* 2 */;

let dependencyMap;

let c10;
let c9;
let metroImportAll;
let obj2;
const View = react_native.View;
const isGuildOwner = GuildRecord.isGuildOwner;
let Fragment = Fragment_mod;
({ jsx: metroImportAll, jsxs: c9, Fragment: c10 } = Fragment);
let c11 = 100;
let obj = { section: obj2, sectionContent: { alignItems: "center", flexDirection: "row", flexGrow: 1 }, avatar: { marginRight: 8 }, labelDetail: { marginRight: 12 }, sectionIcon: { marginRight: 6 } };
obj2 = { alignItems: "center", backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH, borderRadius: nativeDefault.radii.sm, color: nativeDefault.colors.TEXT_DEFAULT, flexDirection: "row", marginBottom: 8, marginTop: 8, padding: 16 };
let closure_12 = createStyles.createStyles(obj);
const constants = { MEMBERS: 0, [0]: "MEMBERS", ROLES: 1, [1]: "ROLES" };
let result = size.fileFinishedImporting("modules/channel_permissions/native/components/ChannelAccessInfo.tsx");

export default function ChannelAccessInfo(guild) {
  let closure_2;
  let intl2;
  let items3;
  let items4;
  let items5;
  let items6;
  let obj10;
  let obj9;
  let tmp16;
  guild = guild.guild;
  const channel = guild.channel;
  const tmp = closure_12();
  dependencyMap = tmp;
  let intl = guild(1113).intl;
  const stringResult = intl.string(guild(1113).t.li1wKf);
  let obj = guild(504);
  let items = [GuildRoleStore];
  const items1 = [guild, channel];
  const stateFromStoresArray = obj.useStateFromStoresArray(items, () => {
    const obj = ChannelPermissionsUtils;
    return obj.getExistingRoles(guild, GuildRoleStore.getSortedRoles(guild.id), channel, channel.accessPermissions);
  }, items1);
  let id;
  let tmp5 = GuildMemberStore;
  const getMemberIds = GuildMemberStore.getMemberIds;
  if (guild != null) {
    id = guild.id;
  }
  const memberIds = getMemberIds(id);
  const tmp2Result = guild(9131);
  const existingMembers = tmp2Result.getExistingMembers(memberIds, channel, guild, channel.accessPermissions);
  const tmp8 = 0 === stateFromStoresArray.length && 1 === existingMembers.length && isGuildOwner(guild, existingMembers[0]);
  let first = null;
  if (tmp8) {
    first = existingMembers[0];
  }
  const tmp12 = closure_10;
  let tmp13 = closure_8;
  const items2 = [closure_8(tmp2(5710).Text, { variant: "body-sm/medium", children: stringResult }), ];
  let obj2 = {
    accessibilityLabel: stringResult,
    accessibilityRole: "button",
    onPress: function handleSectionPressed() {
      const obj = channel_permissions_ChannelPermissionsUtils;
      const result = obj.openChannelMembersActionSheet(channel.id, channel.guild_id);
    },
    style: tmp.section,
    children: items6
  };
  const tmp14 = View;
  let obj3 = { style: tmp.sectionContent, children: tmp11(tmp12, obj10) };
  const PressableOpacity = tmp2(6811).PressableOpacity;
  if (null != first) {
    let obj4 = { children: items3 };
    let obj5 = { style: tmp.avatar, user: first, guildId: guild.id, size: tmp2(1188).AvatarSizes.XSMALL };
    const Avatar = tmp2(1188).Avatar;
    items3 = [tmp13(Avatar, obj5), ];
    let obj6 = { children: items4 };
    let obj7 = { variant: "body-sm/semibold", children: obj9.getUserTag(first) };
    const Text = tmp2(5710).Text;
    obj9 = channel(5244);
    items4 = [tmp13(Text, obj7), ];
    let obj8 = { variant: "body-xs/medium", children: intl2.string(tmp2(1113).t.rt0ERW) };
    const Text2 = tmp2(5710).Text;
    intl2 = tmp2(1113).intl;
    items4[1] = tmp13(Text2, obj8);
    items3[1] = closure_9(tmp14, obj6);
    tmp16 = channel;
    obj10 = obj4;
  } else {
    function renderCounts(MEMBERS, length, arg2, GroupIcon) {
      let items;
      if (0 === length) {
        return null;
      } else {
        let tmp4;
        let tmp5;
        if (constants.MEMBERS === MEMBERS) {
          let formatToPlainStringResult;
          let tmp13;
          if (length > c11) {
            const intl4 = intl5.intl;
            const obj2 = { count: tmp12 };
            formatToPlainStringResult = intl4.formatToPlainString(intl5.t.PR5l07, obj2);
            tmp13 = require;
          } else {
            tmp13 = require;
            const intl3 = intl5.intl;
            const obj3 = { count: length };
            formatToPlainStringResult = intl3.formatToPlainString(intl5.t.bu5sya, obj3);
          }
          tmp4 = tmp13;
          tmp5 = formatToPlainStringResult;
        } else if (tmp25.ROLES === MEMBERS) {
          let formatToPlainStringResult1;
          let tmp7;
          if (length > c11) {
            const intl2 = intl5.intl;
            const obj4 = { count: tmp6 };
            formatToPlainStringResult1 = intl2.formatToPlainString(intl5.t["+OYnFQ"], obj4);
            tmp7 = require;
          } else {
            tmp7 = require;
            const intl = intl5.intl;
            const obj5 = { count: length };
            formatToPlainStringResult1 = intl.formatToPlainString(intl5.t.T2BEtm, obj5);
          }
          tmp4 = tmp7;
          tmp5 = formatToPlainStringResult1;
        } else {
          const obj = GlobalUtils;
          obj.assertNever(MEMBERS);
          tmp4 = require;
        }
        const Fragment = react.Fragment;
        const obj6 = { children: items };
        const obj7 = { size: "sm", style: closure_2.sectionIcon };
        items = [metroImportAll(GroupIcon, obj7), ];
        const obj8 = { style: closure_2.labelDetail, variant: "body-sm/medium", children: tmp5 };
        items[1] = metroImportAll(tmp4(5710).Text, obj8);
        return React4(Fragment, obj6);
      }
    }
    obj10 = { children: items5 };
    const MEMBERS = constants.MEMBERS;
    const length = existingMembers.length;
    channel(13384);
    items5 = [renderCounts(MEMBERS, length, 0, tmp2(6759).GroupIcon), ];
    const ROLES = constants.ROLES;
    const length2 = stateFromStoresArray.length;
    channel(9163);
    items5[1] = renderCounts(ROLES, length2, 0, guild(9161).ShieldUserIcon);
    tmp16 = channel;
  }
  const obj11 = { children: items2 };
  items6 = [tmp13(tmp14, obj3), ];
  const obj12 = { source: tmp16(13386), size: guild(1188).Icon.Sizes.SMALL };
  const Icon = tmp2(1188).Icon;
  items6[1] = tmp13(Icon, obj12);
  items2[1] = closure_9(PressableOpacity, obj2);
  return closure_9(tmp12, obj11);
};
