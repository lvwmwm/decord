// Module ID: 13683
// Function ID: 13684
// Name: useConjureChannelProject
// Dependencies: [5130, 5089, 5150, 5402, 1071, 7703, 504, 11, 5403, 2]
// Exports: default

// Module 13683 (useConjureChannelProject)
import Constants from "Constants" /* 1071 */;
import ConjureProjectStore2 from "ConjureProjectStore" /* 5402 */;
import GuildMemberStore from "GuildMemberStore" /* 5130 */;
import GuildStore from "GuildStore" /* 5089 */;
import PermissionStore from "PermissionStore" /* 5150 */;
import size from "module_2" /* 2 */;

const ConjureProjectStore = ConjureProjectStore2;

const isProjectOwner = ConjureProjectStore2.isProjectOwner;
const Permissions = Constants.Permissions;
let result = size.fileFinishedImporting("modules/conjure/app_channel/useConjureChannelProject.tsx");

export default function useConjureChannelProject(guild_id) {
  let stateFromStores;
  let stateFromStoresArray;
  const tmp = require;
  const tmp2 = stateFromStores;
  let obj = require("ConjureUtils");
  const conjureChannelAppIdResult = obj.conjureChannelAppId(guild_id);
  require = conjureChannelAppIdResult;
  guild_id = undefined;
  if (guild_id != null) {
    guild_id = guild_id.guild_id;
  }
  if (guild_id == null) {
    guild_id = null;
  }
  let items = [GuildStore, PermissionStore];
  const items1 = [guild_id];
  const tmpResult = tmp(tmp2[6]);
  stateFromStores = tmpResult.useStateFromStores(items, () => {
    let guild = null;
    if (null != guild_id) {
      guild = GuildStore.getGuild(tmp);
    }
    const canResult = null != guild && PermissionStore.can(Permissions.MANAGE_GUILD, guild);
    return canResult;
  }, items1);
  const items2 = [stateFromStoresArray];
  const items3 = [guild_id];
  const tmpResult3 = tmp(tmp2[6]);
  stateFromStoresArray = tmpResult3.useStateFromStoresArray(items2, () => {
    let items;
    if (null != guild_id) {
      const selfMember = GuildMemberStore.getSelfMember(tmp);
      let roles;
      if (selfMember != null) {
        roles = selfMember.roles;
      }
      if (roles == null) {
        roles = [];
      }
      items = roles;
    } else {
      items = [];
    }
    return items;
  }, items3);
  const items4 = [ConjureProjectStore];
  const items5 = [conjureChannelAppIdResult, stateFromStores, stateFromStoresArray, guild_id];
  const tmpResult4 = tmp(tmp2[6]);
  return tmpResult4.useStateFromStores(items4, () => {
    let result1;
    if (null == result1) {
      return null;
    } else {
      const result = ConjureProjectStore.findProjectByApplicationId(tmp);
      if (null != result) {
        if (!isProjectOwner(result)) {
          result1 = null;
          if (null != guild_id) {
            const obj = guild_id(stateFromStores[7]);
            result1 = obj.castGuildIdAsEveryoneGuildRoleId(tmp2);
          }
          let prop = result.collaborator_role_ids;
          if (prop == null) {
            prop = [];
          }
          let tmp7 = null;
          if (result.guild_id === guild_id) {
            tmp7 = null;
            const obj2 = require("ConjureProjectTypes");
            if (obj2.isProjectGuildCollaborationEnabled(result)) {
              const tmp10 = stateFromStores;
              if (tmp10) {
                tmp7 = result;
              } else {
                tmp7 = null;
              }
            }
          }
          return tmp7;
        }
      }
      return result;
    }
  }, items5);
};
