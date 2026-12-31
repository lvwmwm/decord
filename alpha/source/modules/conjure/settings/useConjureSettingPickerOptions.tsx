// Module ID: 11189
// Function ID: 11190
// Name: useConjureSettingPickerOptions
// Dependencies: [19, 2174, 5250, 5329, 5311, 5305, 5262, 5330, 5340, 5600, 1392, 5552, 8005, 1071, 1083, 504, 7906, 5335, 1114, 4499, 11073, 6801, 11164, 6023, 6022, 2]
// Exports: conjureBotCanAccessChannel, conjureChannelBotAccessWarningText, conjureSettingPickedIds, conjureSettingsBotApplicationId, default, useConjureChannelBotAccessWarning, useConjureSettingsGuildId, withPickCap, withSavedPicks

// Module 11189 (useConjureSettingPickerOptions)
import intl2 from "intl" /* 1114 */;
import _modDef4499 from "module_4499" /* 4499 */;
import PermissionUtilsAll from "PermissionUtils" /* 5335 */;
import GuildActionCreatorsDefault from "GuildActionCreators" /* 6801 */;
import ConjureUtils from "ConjureUtils" /* 7906 */;
import useIsConjureProjectLive from "useIsConjureProjectLive" /* 11073 */;
import react_mod from "react" /* 19 */;
import ApplicationStore from "ApplicationStore" /* 2174 */;
import ChannelStore from "ChannelStore" /* 5250 */;
import GuildChannelStore from "GuildChannelStore" /* 5329 */;
import GuildMemberStore from "GuildMemberStore" /* 5311 */;
import GuildRoleStore from "GuildRoleStore" /* 5305 */;
import GuildStore from "GuildStore" /* 5262 */;
import PermissionStore from "PermissionStore" /* 5330 */;
import RelationshipStore from "RelationshipStore" /* 5340 */;
import StreamerModeStore from "StreamerModeStore" /* 5600 */;
import UserStore from "UserStore" /* 1392 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5552 */;
import ConjurePublishStatusStore from "ConjurePublishStatusStore" /* 8005 */;
import Constants from "Constants" /* 1071 */;
import BigFlagUtils from "BigFlagUtils" /* 1083 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, channel, dependencyMap, importDefault;

let Permissions;
let closure_17;
let react = react_mod;
({ ChannelTypes: closure_17, Permissions } = Constants);
let closure_19 = BigFlagUtils.combine(Permissions.VIEW_CHANNEL, Permissions.SEND_MESSAGES);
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
  const useConjureGuildMemberUsers = tmp(tmp2[22]).useConjureGuildMemberUsers;
  tmp(stateFromStores1[22]);
  if ("user" === type.type) {
    tmp9 = guildId;
  }
  const conjureGuildMemberUsers = useConjureGuildMemberUsers(tmp9);
  const items4 = [StreamerModeStore];
  const tmpResult2 = tmp(stateFromStores1[15]);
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
            obj2 = guildId(stateFromStores1[23]);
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
          const obj = closure_0(stateFromStores1[22]);
          const result = obj.conjureMemberUsername(id, stateFromStores2);
          const obj2 = { id: id.id, label: obj3.getName(closure_1_0, null, id) };
          obj3 = closure_0(stateFromStores1[24]);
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
export function conjureBotCanAccessChannel(type, user, arg2) {
  if ("view" !== arg2) {
    let VIEW_CHANNEL;
    if (type.type !== constants.GUILD_CATEGORY) {
      VIEW_CHANNEL = closure_19;
    }
    const obj2 = { permission: VIEW_CHANNEL, user, context: type };
    const obj = PermissionUtilsAll;
    return obj.can(obj2);
  }
  VIEW_CHANNEL = Permissions.VIEW_CHANNEL;
}
export function conjureChannelBotAccessWarningText(arg0) {
  let BudgU2;
  let num = arg1;
  if (arg1 === undefined) {
    num = 1;
  }
  const count = Math.max(1, num);
  const intl = intl2.intl;
  const formatToPlainString = intl.formatToPlainString;
  if ("view" === arg0) {
    BudgU2 = _modDef4499.TTkpzz;
  } else {
    BudgU2 = _modDef4499.BudgU2;
  }
  return formatToPlainString(BudgU2, { count });
}
export function conjureSettingsBotApplicationId(preview_guild_id, arg1, arg2) {
  if (arg1) {
    let application_id;
    if (null != preview_guild_id.preview_application_id) {
      application_id = preview_guild_id.preview_application_id;
    }
    return application_id;
  }
  application_id = preview_guild_id.application_id;
}
export function useConjureChannelBotAccessWarning(projectId, guildId, isPreview, memo, channel_access) {
  let constants2;
  let stateFromStores;
  _require = projectId;
  importDefault = guildId;
  let closure_2 = isPreview;
  dependencyMap = memo;
  react = channel_access;
  let tmp = _require;
  let tmp2 = dependencyMap;
  let obj = require("get initialized");
  let items = [ConjureProjectStore, ConjurePublishStatusStore, stateFromStores];
  const items1 = [channel_access, isPreview, projectId];
  stateFromStores = obj.useStateFromStores(items, () => {
    if (null == channel_access) {
      return null;
    } else {
      const project = ConjureProjectStore.getProject(projectId);
      if (null == project) {
        return null;
      } else {
        const publishStatus = ConjurePublishStatusStore.getPublishStatus(project.id);
        let publishState;
        if (publishStatus != null) {
          publishState = publishStatus.publishState;
        }
        if (publishState == null) {
          publishState = null;
        }
        let tmp6 = isPreview;
        const obj = useIsConjureProjectLive;
        obj.isConjureProjectLive(project, publishState);
        if (isPreview) {
          tmp6 = null != project.preview_guild_id;
        }
        if (tmp6) {
          tmp6 = project.preview_guild_id !== project.guild_id;
        }
        if (isPreview) {
          let application_id;
          if (null != project.preview_application_id) {
            application_id = project.preview_application_id;
          }
          const application = ApplicationStore.getApplication(application_id);
          let id;
          if (application != null) {
            const bot = application.bot;
            if (bot != null) {
              id = bot.id;
            }
          }
          if (id == null) {
            id = application_id;
          }
          return id;
        }
        application_id = project.application_id;
      }
    }
  }, items1);
  let tmp4 = null != channel_access;
  if (tmp4) {
    tmp4 = memo.length > 0;
  }
  let closure_6 = tmp4;
  const items2 = [stateFromStores, guildId, tmp4];
  const effect = react.useEffect(() => {
    const tmp = closure_6 && null != guildId && null != stateFromStores && !GuildMemberStore.isMember(guildId, stateFromStores);
    if (tmp) {
      const items = [stateFromStores];
      const obj = GuildActionCreatorsDefault;
      const membersById = obj.requestMembersById(guildId, items);
    }
  }, items2);
  const items3 = [closure_6, GuildMemberStore, GuildRoleStore, GuildStore];
  const items4 = [stateFromStores, channel_access, memo, guildId];
  let formatToPlainStringResult;
  const tmpResult = tmp(504);
  if (tmpResult.useStateFromStores(items3, () => {
    const f134497 = (item) => {
      channel = channel.getChannel(item);
      let tmp2 = null != channel;
      if (tmp2) {
        if ("view" !== channel_access) {
          let VIEW_CHANNEL;
          if (channel.type !== constants.GUILD_CATEGORY) {
            VIEW_CHANNEL = closure_2_19;
          }
          const obj2 = { permission: VIEW_CHANNEL, user: tmp3, context: channel };
          const obj = isPreview(memo[17]);
          tmp2 = !obj.can(obj2);
        }
        VIEW_CHANNEL = constants2.VIEW_CHANNEL;
      }
      return tmp2;
    };
    let tmp = null != channel_access;
    if (tmp) {
      let tmp2 = guildId;
      tmp = null != guildId;
    }
    if (tmp) {
      const tmp3 = stateFromStores;
      tmp = null != stateFromStores;
    }
    if (tmp) {
      tmp = 0 !== memo.length;
    }
    if (tmp) {
      const guild = GuildStore.getGuild(guildId);
      const sortedRoles = GuildRoleStore.getSortedRoles(guildId);
      tmp = GuildMemberStore.isMember(guildId, stateFromStores) && memo.some(f134497);
      const someResult = GuildMemberStore.isMember(guildId, stateFromStores) && memo.some(f134497);
    }
    return tmp;
  }, items4)) {
    if (null != channel_access) {
      let BudgU2;
      let num2 = memo.length;
      if (num2 === undefined) {
        num2 = 1;
      }
      const _Math = Math;
      const bound = Math.max(1, num2);
      const intl = tmp(1114).intl;
      const formatToPlainString = intl.formatToPlainString;
      if ("view" === channel_access) {
        BudgU2 = _modDef4499.TTkpzz;
      } else {
        BudgU2 = _modDef4499.BudgU2;
      }
      let obj2 = { count: bound };
      formatToPlainStringResult = formatToPlainString(BudgU2, obj2);
    }
  }
  return formatToPlainStringResult;
}
