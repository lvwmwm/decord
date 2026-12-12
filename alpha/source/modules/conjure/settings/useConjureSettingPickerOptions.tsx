// Module ID: 19135
// Function ID: 19136
// Name: useConjureSettingPickerOptions
// Dependencies: [19, 2171, 5093, 5174, 5156, 5150, 5115, 5186, 5300, 1389, 5423, 1071, 1083, 504, 7737, 5181, 6635, 19136, 5858, 5857, 2]
// Exports: conjureBotCanAccessChannel, conjureSettingPickedIds, default, useConjureChannelBotAccessWarning, useConjureSettingsGuildId, withPickCap, withSavedPicks

// Module 19135 (useConjureSettingPickerOptions)
import PermissionUtilsAll from "PermissionUtils" /* 5181 */;
import GuildActionCreatorsDefault from "GuildActionCreators" /* 6635 */;
import ConjureUtils from "ConjureUtils" /* 7737 */;
import react from "react" /* 19 */;
import ApplicationStore from "ApplicationStore" /* 2171 */;
import ChannelStore from "ChannelStore" /* 5093 */;
import GuildChannelStore from "GuildChannelStore" /* 5174 */;
import GuildMemberStore from "GuildMemberStore" /* 5156 */;
import GuildRoleStore from "GuildRoleStore" /* 5150 */;
import GuildStore from "GuildStore" /* 5115 */;
import RelationshipStore from "RelationshipStore" /* 5186 */;
import StreamerModeStore from "StreamerModeStore" /* 5300 */;
import UserStore from "UserStore" /* 1389 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5423 */;
import Constants from "Constants" /* 1071 */;
import BigFlagUtils from "BigFlagUtils" /* 1083 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, closure_5, dependencyMap, guild, sortedRoles;

let Permissions;
let closure_15;
({ ChannelTypes: closure_15, Permissions } = Constants);
let closure_17 = BigFlagUtils.combine(Permissions.VIEW_CHANNEL, Permissions.SEND_MESSAGES);
let result = size.fileFinishedImporting("modules/conjure/settings/useConjureSettingPickerOptions.tsx");

export default function useConjureSettingPickerOptions(arg0, type) {
  let closure_0;
  let conjureGuildRoles;
  _require = arg0;
  const tmp = _require;
  let obj = require("get initialized");
  const items = [GuildChannelStore];
  const items1 = [arg0, type.type];
  const stateFromStores = obj.useStateFromStores(items, () => {
    let channels = null;
    if (null != closure_0) {
      channels = null;
      if ("channel" === type.type) {
        channels = GuildChannelStore.getChannels(tmp);
      }
    }
    return channels;
  }, items1);
  const tmp4 = require("conjureGuildPickerSources");
  let tmp5 = null;
  const useConjureGuildRoles = tmp4.useConjureGuildRoles;
  if ("role" === type.type) {
    tmp5 = arg0;
  }
  conjureGuildRoles = useConjureGuildRoles(tmp5);
  let tmp8 = null;
  const useConjureGuildMemberUsers = tmp(tmp2[17]).useConjureGuildMemberUsers;
  tmp(conjureGuildRoles[17]);
  if ("user" === type.type) {
    tmp8 = arg0;
  }
  const conjureGuildMemberUsers = useConjureGuildMemberUsers(tmp8);
  const items2 = [StreamerModeStore];
  const tmpResult2 = tmp(conjureGuildRoles[13]);
  const stateFromStores1 = tmpResult2.useStateFromStores(items2, () => StreamerModeStore.hidePersonalInformation);
  const items3 = [stateFromStores, , , , , , ];
  ({ channel_filter: arr4[1], type: arr4[2] } = type);
  items3[3] = arg0;
  items3[4] = stateFromStores1;
  items3[5] = conjureGuildRoles;
  items3[6] = conjureGuildMemberUsers;
  return conjureGuildMemberUsers.useMemo(() => {
    type = type.type;
    if ("channel" === type) {
      let mapped = null;
      if (null != stateFromStores) {
        let obj = ConjureUtils;
        let result = obj.conjureSettingChannels(tmp4, tmp.channel_filter);
        mapped = result.map((id) => {
          let obj2;
          const obj = { id: id.id, label: obj2.computeChannelName(id, closure_1_13, closure_1_11) };
          obj2 = closure_1_0(conjureGuildRoles[18]);
          return obj;
        });
      }
      return mapped;
    } else if ("role" === type) {
      return conjureGuildRoles.map((id) => ({ id: id.id, label: id.name }));
    } else if ("user" === type) {
      return conjureGuildMemberUsers.map((id) => {
        let obj3;
        let obj4;
        const obj = closure_0(conjureGuildRoles[17]);
        const result = obj.conjureMemberUsername(id, stateFromStores1);
        const obj2 = { id: id.id, label: obj3.getName(closure_1_0, null, id) };
        obj3 = closure_0(conjureGuildRoles[19]);
        if ("" === result) {
          obj4 = {};
        } else {
          obj4 = { description: result };
        }
        const merged = Object.assign(obj4);
        return obj2;
      });
    } else {
      return [];
    }
  }, items3);
};
export const MAX_CONJURE_SETTING_PICKS = 25;
export function conjureSettingPickedIds(value) {
  let tmp = value;
  if (!Array.isArray(value)) {
    if (typeof value === "string") {
      let items1;
      if ("" !== value) {
        const items = [value];
        items1 = items;
      }
      tmp = items1;
    }
    items1 = [];
  }
  return tmp;
}
export function withSavedPicks(arr, value, arg2) {
  let items3;
  let closure_0 = arr;
  let closure_1 = arg2;
  arr = value;
  if (!Array.isArray(value)) {
    if (typeof value === "string") {
      let items1;
      if ("" !== value) {
        const items = [value];
        items1 = items;
      }
      arr = items1;
    }
    items1 = [];
  }
  if (0 === arr.length) {
    const items2 = [];
    HermesBuiltin.arraySpread(items2, arr, 0);
    items3 = items2;
  } else {
    items3 = [];
    const arraySpreadResult3 = HermesBuiltin.arraySpread(items3, arr.map((item) => {
      let closure_0 = item;
      let found = closure_0.find((id) => id.id === closure_0);
      if (found == null) {
        found = closure_1(item);
      }
      return found;
    }), 0);
    HermesBuiltin.arraySpread(items3, arr.filter((id) => !arr.includes(id.id)), arraySpreadResult3);
  }
  return items3;
}
export function withPickCap(items1, first1) {
  let mapped;
  if (first1.length < 25) {
    const items = [];
    HermesBuiltin.arraySpread(items, items1, 0);
    mapped = items;
  } else {
    mapped = items1.map((id) => {
      let tmp = id;
      if (!first1.includes(id.id)) {
        const obj = { disabled: true };
        const merged = Object.assign(id);
        tmp = obj;
      }
      return tmp;
    });
  }
  return mapped;
}
export function useConjureSettingsGuildId(projectId, flag) {
  _require = projectId;
  let closure_1 = flag;
  let obj = require("get initialized");
  const items = [ConjureProjectStore];
  const items1 = [flag, projectId];
  return obj.useStateFromStores(items, () => {
    const obj = ConjureUtils;
    return obj.conjureSettingsGuildId(ConjureProjectStore.getProject(projectId), flag);
  }, items1);
}
export function conjureBotCanAccessChannel(type, arg1, user, arg3) {
  if (type.type !== constants.GUILD_VOICE) {
    let VIEW_CHANNEL;
    if (type.type !== tmp.GUILD_STAGE_VOICE) {
      VIEW_CHANNEL = closure_17;
    }
    if (null != user) {
      const tmp4 = arg3;
      if (tmp4) {
        const obj3 = { permission: VIEW_CHANNEL, user, context: type };
        const obj2 = PermissionUtilsAll;
        return obj2.can(obj3);
      }
    }
    let deny;
    if (type.permissionOverwrites[arg1] != null) {
      deny = tmp6.deny;
    }
    if (deny == null) {
      deny = BigFlagUtils.EMPTY_FLAG;
    }
    const obj = BigFlagUtils;
    return !obj.hasAny(deny, VIEW_CHANNEL);
  }
  VIEW_CHANNEL = Permissions.VIEW_CHANNEL;
}
export function useConjureChannelBotAccessWarning(projectId, guildId, isPreview, arg3) {
  let length;
  let member;
  _require = projectId;
  let closure_1 = guildId;
  let closure_2 = isPreview;
  dependencyMap = arg3;
  let obj = require("get initialized");
  let items = [ConjureProjectStore, closure_5];
  const items1 = [isPreview, projectId];
  const stateFromStores = obj.useStateFromStores(items, () => {
    const project = ConjureProjectStore.getProject(projectId);
    if (null == project) {
      return null;
    } else {
      let prop = null;
      if (isPreview) {
        prop = project.preview_application_id;
      }
      if (prop == null) {
        prop = project.application_id;
      }
      const application = ApplicationStore.getApplication(prop);
      let id;
      if (application != null) {
        const bot = application.bot;
        if (bot != null) {
          id = bot.id;
        }
      }
      if (id == null) {
        id = prop;
      }
      return id;
    }
  }, items1);
  let tmp2 = arg3.length > 0;
  closure_5 = tmp2;
  const items2 = [stateFromStores, guildId, tmp2];
  const effect = stateFromStores.useEffect(() => {
    const tmp = closure_5 && null != guildId && null != stateFromStores && !GuildMemberStore.isMember(guildId, stateFromStores);
    if (tmp) {
      const items = [stateFromStores];
      const obj = GuildActionCreatorsDefault;
      const membersById = obj.requestMembersById(guildId, items);
    }
  }, items2);
  let obj2 = require("get initialized");
  const items3 = [ChannelStore, GuildMemberStore, GuildRoleStore, GuildStore];
  const items4 = [stateFromStores, arg3, guildId];
  return obj2.useStateFromStores(items3, () => {
    if (null != closure_1) {
      let obj = length;
      if (0 !== length.length) {
        let tmp2 = guild;
        guild = guild.getGuild(tmp);
        sortedRoles = sortedRoles.getSortedRoles(tmp);
        let isMemberResult = null != stateFromStores;
        if (isMemberResult) {
          const tmp8 = member;
          isMemberResult = member.isMember(tmp, tmp6);
        }
        let closure_0 = isMemberResult;
        return obj.some((item) => {
          const channel = ChannelStore.getChannel(item);
          let tmp2 = null != channel;
          if (tmp2) {
            if (channel.type !== constants.GUILD_VOICE) {
              let VIEW_CHANNEL;
              if (channel.type !== tmp6.GUILD_STAGE_VOICE) {
                VIEW_CHANNEL = closure_17;
              }
              if (null != stateFromStores) {
                let canResult;
                if (tmp5) {
                  const obj3 = { permission: VIEW_CHANNEL, user: stateFromStores, context: channel };
                  const obj2 = PermissionUtilsAll;
                  canResult = obj2.can(obj3);
                }
                tmp2 = !canResult;
              }
              let deny;
              if (channel.permissionOverwrites[tmp3] != null) {
                deny = tmp8.deny;
              }
              if (deny == null) {
                deny = BigFlagUtils.EMPTY_FLAG;
              }
              const obj = BigFlagUtils;
              canResult = !obj.hasAny(deny, VIEW_CHANNEL);
            }
            VIEW_CHANNEL = Permissions.VIEW_CHANNEL;
          }
          return tmp2;
        });
      }
    }
    return false;
  }, items4);
}
