// Module ID: 11021
// Function ID: 11022
// Name: conjureGuildPickerSources
// Dependencies: [19, 5212, 5206, 1391, 504, 1258, 5499, 6701, 6702, 2]
// Exports: conjureMemberUsername, useConjureGuildMemberUsers, useConjureGuildRoles, useConjureMemberRequests

// Module 11021 (conjureGuildPickerSources)
import GlobalUtils from "GlobalUtils" /* 1258 */;
import UserUtils from "UserUtils" /* 5499 */;
import GuildUtilsDefault from "GuildUtils" /* 6701 */;
import GuildActionCreatorsDefault from "GuildActionCreators" /* 6702 */;
import react from "react" /* 19 */;
import GuildMemberStore from "GuildMemberStore" /* 5212 */;
import GuildRoleStore from "GuildRoleStore" /* 5206 */;
import UserStore from "UserStore" /* 1391 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const result = size.fileFinishedImporting("modules/conjure/guild_pickers/conjureGuildPickerSources.tsx");

export function useConjureGuildRoles(guildId) {
  _require = guildId;
  const items = [GuildRoleStore];
  const items1 = [guildId];
  const obj = require("get initialized");
  return obj.useStateFromStoresArray(items, () => {
    let sortedRoles;
    if (null != guildId) {
      sortedRoles = GuildRoleStore.getSortedRoles(tmp);
    } else {
      sortedRoles = [];
    }
    return sortedRoles;
  }, items1);
}
export function useConjureGuildMemberUsers(guildId) {
  _require = guildId;
  const items = [GuildMemberStore, UserStore];
  const items1 = [guildId];
  const obj = require("get initialized");
  return obj.useStateFromStoresArray(items, () => {
    let found;
    let user;
    if (null != guildId) {
      const memberIds = GuildMemberStore.getMemberIds(tmp);
      const mapped = memberIds.map((item) => user.getUser(item));
      found = mapped.filter(GlobalUtils.isNotNullish);
    } else {
      found = [];
    }
    return found;
  }, items1);
}
export function conjureMemberUsername(id, arg1) {
  let identifiable = "always";
  const getUserTag = UserUtils.getUserTag;
  UserUtils;
  if (arg1) {
    identifiable = "never";
  }
  return getUserTag(id, { identifiable });
}
export function useConjureMemberRequests(guildId, memo) {
  let member;
  let closure_0 = guildId;
  let items = memo;
  if (memo === undefined) {
    items = [];
  }
  const items1 = [guildId];
  const effect = react.useEffect(() => {
    if (null != guildId) {
      const obj = GuildUtilsDefault;
      const members = obj.requestMembers(tmp, "", 25);
    }
  }, items1);
  const joined = items.join(",");
  const items2 = [guildId, joined];
  const effect1 = react.useEffect(() => {
    if (null != guildId) {
      const str = joined;
      if ("" !== joined) {
        const parts = str.split(",");
        const found = parts.filter((item) => !member.isMember(guildId, item));
        if (found.length > 0) {
          const obj = GuildActionCreatorsDefault;
          const membersById = obj.requestMembersById(tmp, found);
        }
      }
    }
  }, items2);
  const items3 = [guildId];
  return react.useCallback((str) => {
    const trimmed = str.trim();
    let tmp3 = null != guildId;
    const tmp2 = guildId;
    if (tmp3) {
      tmp3 = "" !== trimmed;
    }
    if (tmp3) {
      const obj = GuildUtilsDefault;
      const members = obj.requestMembers(tmp2, trimmed, 25);
    }
  }, items3);
}
