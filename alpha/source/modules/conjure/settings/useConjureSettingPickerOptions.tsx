// Module ID: 11045
// Function ID: 11046
// Name: useConjureSettingPickerOptions
// Dependencies: [19, 2173, 5151, 5230, 5212, 5206, 5163, 5231, 5241, 5500, 1391, 5453, 1071, 1083, 504, 7804, 5236, 1114, 4434, 6702, 11021, 5924, 5923, 2]
// Exports: conjureChannelBotAccessWarningText, conjureSettingPickedIds, default, useConjureChannelBotAccessWarning, useConjureSettingsGuildId, withPickCap, withSavedPicks

// Module 11045 (useConjureSettingPickerOptions)
import intl3 from "intl" /* 1114 */;
import _modDef4434 from "module_4434" /* 4434 */;
import PermissionUtilsAll from "PermissionUtils" /* 5236 */;
import GuildActionCreatorsDefault from "GuildActionCreators" /* 6702 */;
import ConjureUtils from "ConjureUtils" /* 7804 */;
import react from "react" /* 19 */;
import ApplicationStore from "ApplicationStore" /* 2173 */;
import ChannelStore from "ChannelStore" /* 5151 */;
import GuildChannelStore from "GuildChannelStore" /* 5230 */;
import GuildMemberStore from "GuildMemberStore" /* 5212 */;
import GuildRoleStore from "GuildRoleStore" /* 5206 */;
import GuildStore from "GuildStore" /* 5163 */;
import PermissionStore from "PermissionStore" /* 5231 */;
import RelationshipStore from "RelationshipStore" /* 5241 */;
import StreamerModeStore from "StreamerModeStore" /* 5500 */;
import UserStore from "UserStore" /* 1391 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5453 */;
import Constants from "Constants" /* 1071 */;
import BigFlagUtils from "BigFlagUtils" /* 1083 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, closure_5, dependencyMap, guild, importDefault, sortedRoles;

let Permissions;
let closure_16;
function conjureBotCanAccessChannel(channel, arg1, stateFromStores, isMemberResult) {
  if (channel.type !== constants.GUILD_VOICE) {
    if (channel.type !== constants.GUILD_STAGE_VOICE) {
      let VIEW_CHANNEL;
      if (channel.type !== constants.GUILD_CATEGORY) {
        VIEW_CHANNEL = closure_18;
      }
      if (null != stateFromStores) {
        const tmp4 = isMemberResult;
        if (tmp4) {
          const obj3 = { permission: VIEW_CHANNEL, user: stateFromStores, context: channel };
          const obj2 = PermissionUtilsAll;
          return obj2.can(obj3);
        }
      }
      let deny;
      if (channel.permissionOverwrites[arg1] != null) {
        deny = tmp6.deny;
      }
      if (deny == null) {
        deny = BigFlagUtils.EMPTY_FLAG;
      }
      const obj = BigFlagUtils;
      return !obj.hasAny(deny, VIEW_CHANNEL);
    }
  }
  VIEW_CHANNEL = Permissions.VIEW_CHANNEL;
}
({ ChannelTypes: closure_16, Permissions } = Constants);
let closure_18 = BigFlagUtils.combine(Permissions.VIEW_CHANNEL, Permissions.SEND_MESSAGES);
let result = size.fileFinishedImporting("modules/conjure/settings/useConjureSettingPickerOptions.tsx");

export default function useConjureSettingPickerOptions(guildId, type) {
  let stateFromStores1;
  _require = guildId;
  const tmp = _require;
  let obj = require("get initialized");
  const items = [GuildChannelStore];
  const items1 = [guildId, type.type];
  const stateFromStores = obj.useStateFromStores(items, () => {
    let channels = null;
    if (null != guildId) {
      channels = null;
      if ("channel" === type.type) {
        channels = GuildChannelStore.getChannels(tmp);
      }
    }
    return channels;
  }, items1);
  let obj2 = require("get initialized");
  const items2 = [PermissionStore];
  const items3 = [, , ];
  ({ channel_filter: arr4[0], type: arr4[1] } = type);
  items3[2] = guildId;
  stateFromStores1 = obj2.useStateFromStores(items2, () => {
    let num = 0;
    if (null != guildId) {
      num = 0;
      if ("channel" === type.type) {
        num = 0;
        if ("category" === type.channel_filter) {
          num = PermissionStore.getGuildVersion(tmp);
        }
      }
    }
    return num;
  }, items3);
  let tmp6 = null;
  const useConjureGuildRoles = require("conjureGuildPickerSources").useConjureGuildRoles;
  const tmp5 = require("conjureGuildPickerSources");
  if ("role" === type.type) {
    tmp6 = guildId;
  }
  const conjureGuildRoles = useConjureGuildRoles(tmp6);
  let tmp9 = null;
  const useConjureGuildMemberUsers = tmp(tmp2[20]).useConjureGuildMemberUsers;
  tmp(stateFromStores1[20]);
  if ("user" === type.type) {
    tmp9 = guildId;
  }
  const conjureGuildMemberUsers = useConjureGuildMemberUsers(tmp9);
  const items4 = [StreamerModeStore];
  const tmpResult2 = tmp(stateFromStores1[14]);
  const stateFromStores2 = tmpResult2.useStateFromStores(items4, () => StreamerModeStore.hidePersonalInformation);
  const items5 = [stateFromStores, , , , , , , ];
  ({ channel_filter: arr6[1], type: arr6[2] } = type);
  items5[3] = guildId;
  items5[4] = stateFromStores2;
  items5[5] = stateFromStores1;
  items5[6] = conjureGuildRoles;
  items5[7] = conjureGuildMemberUsers;
  return conjureGuildRoles.useMemo(() => {
    if (stateFromStores1 < 0) {
      return null;
    } else {
      type = type.type;
      if ("channel" === type) {
        let mapped = null;
        if (null != stateFromStores) {
          let obj = ConjureUtils;
          let result = obj.conjureSettingChannels(tmp3, tmp8.channel_filter);
          mapped = result.map((id) => {
            let obj2;
            const obj = { id: id.id, label: obj2.computeChannelName(id, closure_1_14, closure_1_12) };
            obj2 = guildId(stateFromStores1[21]);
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
          const obj = closure_0(stateFromStores1[20]);
          const result = obj.conjureMemberUsername(id, stateFromStores2);
          const obj2 = { id: id.id, label: obj3.getName(closure_1_0, null, id) };
          obj3 = closure_0(stateFromStores1[22]);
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
    }
  }, items5);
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
export { conjureBotCanAccessChannel };
export function conjureChannelBotAccessWarningText(str) {
  let trimmed;
  if (str != null) {
    trimmed = str.trim();
  }
  if (null != trimmed) {
    let formatToPlainStringResult;
    if ("" !== trimmed) {
      const intl2 = intl3.intl;
      const obj = { botName: trimmed };
      formatToPlainStringResult = intl2.formatToPlainString(_modDef4434["6u+3yl"], obj);
    }
    return formatToPlainStringResult;
  }
  const intl = intl3.intl;
  formatToPlainStringResult = intl.string(_modDef4434.BudgU2);
}
export function useConjureChannelBotAccessWarning(projectId, guildId, isPreview, memo) {
  let member;
  let stateFromStores1;
  _require = projectId;
  importDefault = guildId;
  let closure_2 = isPreview;
  dependencyMap = memo;
  let tmp = _require;
  let tmp2 = dependencyMap;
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
  const tmp4 = memo.length > 0;
  closure_5 = tmp4;
  const items2 = [stateFromStores, guildId, tmp4];
  const effect = stateFromStores.useEffect(() => {
    const tmp = closure_5 && null != guildId && null != stateFromStores && !GuildMemberStore.isMember(guildId, stateFromStores);
    if (tmp) {
      const items = [stateFromStores];
      const obj = GuildActionCreatorsDefault;
      const membersById = obj.requestMembersById(guildId, items);
    }
  }, items2);
  const items3 = [stateFromStores1, GuildMemberStore, GuildRoleStore, GuildStore];
  const items4 = [stateFromStores, memo, guildId];
  const obj2 = require("get initialized");
  stateFromStores1 = obj2.useStateFromStores(items3, () => {
    if (null != closure_1) {
      const obj = memo;
      if (0 !== memo.length) {
        let tmp2 = guild;
        guild = guild.getGuild(tmp);
        sortedRoles = sortedRoles.getSortedRoles(tmp);
        let closure_0 = null != stateFromStores && member.isMember(tmp, tmp6);
        const isMemberResult = null != stateFromStores && member.isMember(tmp, tmp6);
        return obj.some((item) => {
          const channel = ChannelStore.getChannel(item);
          const tmp2 = null != channel && !conjureBotCanAccessChannel(channel, guildId, stateFromStores, closure_0);
          return tmp2;
        });
      }
    }
    return false;
  }, items4);
  const items5 = [ConjureProjectStore, closure_5, UserStore];
  const items6 = [stateFromStores, isPreview, stateFromStores1, projectId];
  const obj3 = require("get initialized");
  let str = obj3.useStateFromStores(items5, () => {
    const tmp = stateFromStores1;
    if (tmp) {
      const project = ConjureProjectStore.getProject(projectId);
      if (null == project) {
        return null;
      } else {
        let prop = null;
        if (isPreview) {
          prop = project.preview_application_id;
        }
        let application_id = prop;
        if (prop == null) {
          application_id = project.application_id;
        }
        const application = ApplicationStore.getApplication(application_id);
        let user = null;
        if (null != stateFromStores) {
          user = UserStore.getUser(tmp10);
        }
        const str = project.name;
        const trimmed = str.trim();
        let tmp14 = null;
        if ("" !== trimmed) {
          let combined = trimmed;
          if (null != prop) {
            combined = trimmed;
            if (prop !== project.application_id) {
              const _HermesInternal = HermesInternal;
              combined = "" + trimmed + " (Preview)";
            }
          }
          tmp14 = combined;
        }
        let username;
        if (user != null) {
          username = user.username;
        }
        if (username == null) {
          let username1;
          if (application != null) {
            const bot = application.bot;
            if (bot != null) {
              username1 = bot.username;
            }
          }
          username = username1;
        }
        if (username == null) {
          let name;
          if (application != null) {
            name = application.name;
          }
          username = name;
        }
        if (username == null) {
          username = tmp14;
        }
        return username;
      }
    } else {
      return null;
    }
  }, items6);
  let tmp7;
  if (stateFromStores1) {
    let trimmed;
    if (str != null) {
      trimmed = str.trim();
    }
    if (null != trimmed) {
      let formatToPlainStringResult;
      if ("" !== trimmed) {
        const intl2 = tmp(1114).intl;
        const obj4 = { botName: trimmed };
        formatToPlainStringResult = intl2.formatToPlainString(_modDef4434["6u+3yl"], obj4);
      }
      tmp7 = formatToPlainStringResult;
    }
    const intl = tmp(1114).intl;
    const tmp10 = importDefault;
    formatToPlainStringResult = intl.string(_modDef4434.BudgU2);
  }
  return tmp7;
}
