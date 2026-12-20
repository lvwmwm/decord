// Module ID: 7804
// Function ID: 7805
// Name: ConjureUtils
// Dependencies: [2173, 5230, 5163, 5231, 5669, 1071, 5454, 5692, 7805, 2]
// Exports: canAccessConjure, canStartConjureProject, conjureSettingChannels, conjureSettingsGuildId, eligibleConjureGuilds, findConjureChannelId, getConjureProjectAccessSettings, hasEligibleConjureGuild, isConjureChannelCandidate, isConjureGuildEligible, isConjureProjectInGuild, resolveConjureWorkspaceGuildId, useIsConjureChannelCandidate

// Module 7804 (ConjureUtils)
import ConjureProjectTypes from "ConjureProjectTypes" /* 5454 */;
import ConjureGuildExperiment from "ConjureGuildExperiment" /* 5692 */;
import useAppChannelApplication from "useAppChannelApplication" /* 7805 */;
import ApplicationStore from "ApplicationStore" /* 2173 */;
import GuildChannelStore_mod from "GuildChannelStore" /* 5230 */;
import GuildStore from "GuildStore" /* 5163 */;
import PermissionStore from "PermissionStore" /* 5231 */;
import SelectedGuildStore from "SelectedGuildStore" /* 5669 */;
import Constants from "Constants" /* 1071 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

let ChannelTypes;
let c3;
let c9;
let closure_4;
const f94764 = (guildId) => {
  const obj = ConjureGuildExperiment;
  const obj2 = { guildId: guildId.id, location: _location };
  return obj.isConjureGuildEnabled(obj2);
};
const f94765 = (id, id2) => {
  let num = -1;
  if (id.id >= id2.id) {
    let num2 = 0;
    if (id.id > id2.id) {
      num2 = 1;
    }
    num = num2;
  }
  return num;
};
function conjureChannelAppId(channel) {
  let type;
  if (channel != null) {
    type = channel.type;
  }
  let tmp2 = null;
  if (type === ChannelTypes.GUILD_APP) {
    let application_id = channel.application_id;
    if (application_id == null) {
      application_id = null;
    }
    tmp2 = application_id;
  }
  return tmp2;
}
let GuildChannelStore = GuildChannelStore_mod;
({ GUILD_SELECTABLE_CHANNELS_KEY: c3, GUILD_VOCAL_CHANNELS_KEY: closure_4 } = GuildChannelStore);
GuildChannelStore = GuildChannelStore_mod;
({ Permissions: c9, ChannelTypes } = Constants);
const NULL_STRING_CHANNEL_ID = Constants.NULL_STRING_CHANNEL_ID;
let items = [, ];
({ GUILD_DIRECTORY: arr[0], GUILD_STORE: arr[1] } = ChannelTypes);
let set = new Set(items);
let result = size.fileFinishedImporting("modules/conjure/shared/ConjureUtils.tsx");

export function conjureSettingsGuildId(project, arg1) {
  let tmp = null;
  if (null != project) {
    tmp = null;
    if ("guild" === project.install_scope) {
      let preview_guild_id = null;
      if (arg1) {
        preview_guild_id = project.preview_guild_id;
      }
      if (preview_guild_id == null) {
        preview_guild_id = project.guild_id;
      }
      if (preview_guild_id == null) {
        preview_guild_id = null;
      }
      tmp = preview_guild_id;
    }
  }
  return tmp;
}
export function conjureSettingChannels(channels, channel_filter) {
  if ("category" === channel_filter) {
    const _Set = Set;
    const items = [];
    HermesBuiltin.arraySpread(items, channels[closure_4], HermesBuiltin.arraySpread(items, channels[closure_3], 0));
    const mapped = items.map((channel) => channel.channel.parent_id);
    const self = this;
    const self2 = this;
    set = new Set(mapped.filter((item) => null != item));
    let items1 = channels[ChannelTypes.GUILD_CATEGORY];
    if (items1 == null) {
      items1 = [];
    }
    const mapped1 = items1.map((channel) => channel.channel);
    return mapped1.filter((id) => {
      let tmp = id.id !== NULL_STRING_CHANNEL_ID;
      if (tmp) {
        const hasItem = set.has(id.id) || PermissionStore.can(constants.VIEW_CHANNEL, id);
        tmp = hasItem;
      }
      return tmp;
    });
  } else {
    let items2;
    let items4;
    if ("voice" === channel_filter) {
      items2 = [];
    } else {
      items2 = channels[closure_3];
    }
    const items3 = [];
    const arraySpreadResult3 = HermesBuiltin.arraySpread(items3, items2, 0);
    if ("text" === channel_filter) {
      items4 = [];
    } else {
      items4 = channels[closure_4];
    }
    HermesBuiltin.arraySpread(items3, items4, arraySpreadResult3);
    const mapped2 = items3.map((channel) => channel.channel);
    return mapped2.filter((type) => !set.has(type.type));
  }
}
export function getConjureProjectAccessSettings(arg0) {
  const obj = { isPublic: arg0 & ConjureProjectTypes.ConjureProjectFlags.PUBLIC, isGuildCollaboration: arg0 & ConjureProjectTypes.ConjureProjectFlags.GUILD_COLLABORATION };
  return obj;
}
export { conjureChannelAppId };
export function isConjureProjectInGuild(item10020, arg1) {
  let tmp = null != item10020;
  if (tmp) {
    let tmp3 = item10020.guild_id === arg1 || item10020.preview_guild_id === arg1;
    if (!tmp3) {
      tmp3 = null == item10020.guild_id && null == item10020.preview_guild_id;
    }
    tmp = tmp3;
  }
  return tmp;
}
export function findConjureChannelId(guild_id, application_id) {
  const tmp = GuildChannelStore.getChannels(guild_id)[_false];
  for (const item10012 of tmp) {
    let channel = item10012.channel;
    if (conjureChannelAppId(channel) === application_id) {
      let id = channel.id;
      obj.return();
      return id;
    }
  }
  return null;
}
export function isConjureGuildEligible(guildId, location) {
  const obj = ConjureGuildExperiment;
  const obj2 = { guildId: guildId.id, location };
  return obj.isConjureGuildEnabled(obj2);
}
export function eligibleConjureGuilds(arr, arg1) {
  let closure_0 = arg1;
  const found = arr.filter(f94764);
  return found.sort(f94765);
}
export function hasEligibleConjureGuild(guildsArray, useIsOwnedConjureApplication) {
  const _location = useIsOwnedConjureApplication;
  return guildsArray.some((guildId) => {
    const obj = ConjureGuildExperiment;
    const obj2 = { guildId: guildId.id, location: _location };
    return obj.isConjureGuildEnabled(obj2);
  });
}
export function resolveConjureWorkspaceGuildId(ConjureChatStore) {
  let _location;
  let id;
  const guildId = SelectedGuildStore.getGuildId();
  let guild = null;
  if (null != guildId) {
    guild = GuildStore.getGuild(guildId);
  }
  if (null != guild) {
    let obj = require("ConjureGuildExperiment");
    let obj2 = { guildId: guild.id, location: ConjureChatStore };
    if (obj.isConjureGuildEnabled(obj2)) {
      id = guild.id;
    }
    return id;
  }
  const guildsArray = GuildStore.getGuildsArray();
  _require = ConjureChatStore;
  const found = guildsArray.filter(f94764);
  id = undefined;
  const first = found.sort(f94765)[0];
  if (first != null) {
    id = first.id;
  }
  if (id == null) {
    id = null;
  }
}
export function canAccessConjure(guild, getChannelIdForGuildTransition) {
  const obj = ConjureGuildExperiment;
  const obj2 = { guildId: guild.id, location: getChannelIdForGuildTransition };
  return obj.isConjureGuildEnabled(obj2);
}
export function canStartConjureProject(guild, ConjureRemix) {
  let result = PermissionStore.can(constants.MANAGE_CHANNELS, guild) && PermissionStore.can(constants.MANAGE_GUILD, guild);
  if (result) {
    const obj3 = { guildId: guild.id, location: ConjureRemix };
    const obj2 = ConjureGuildExperiment;
    result = obj2.isConjureGuildEnabled(obj3);
  }
  return result;
}
export function isConjureChannelCandidate(channel, ActivitySounds) {
  let type;
  if (channel != null) {
    type = channel.type;
  }
  let tmp3 = null;
  const tmp2 = ChannelTypes;
  if (type === ChannelTypes.GUILD_APP) {
    let application_id = channel.application_id;
    if (application_id == null) {
      application_id = null;
    }
    tmp3 = application_id;
  }
  let application = null;
  if (null != tmp3) {
    application = null;
    const obj = ApplicationStore;
    if (ApplicationStore.isHydrated(tmp3)) {
      application = obj.getApplication(tmp3);
    }
  }
  let type1;
  if (channel != null) {
    type1 = channel.type;
  }
  let result = type1 === tmp2.GUILD_APP;
  if (result) {
    let conjureProjectId;
    if (application != null) {
      conjureProjectId = application.conjureProjectId;
    }
    result = null != conjureProjectId;
  }
  if (result) {
    let guild_id;
    const isConjureGuildEnabled = ConjureGuildExperiment.isConjureGuildEnabled;
    ConjureGuildExperiment;
    if (channel != null) {
      guild_id = channel.guild_id;
    }
    const obj2 = { guildId: guild_id, location: ActivitySounds };
    result = isConjureGuildEnabled(obj2);
  }
  return result;
}
export function useIsConjureChannelCandidate(channel, AppChannel) {
  const obj = useAppChannelApplication;
  const appChannelApplication = obj.useAppChannelApplication(channel);
  let guild_id;
  const useIsConjureGuildEnabled = ConjureGuildExperiment.useIsConjureGuildEnabled;
  ConjureGuildExperiment;
  if (channel != null) {
    guild_id = channel.guild_id;
  }
  let type;
  const obj2 = { guildId: guild_id, location: AppChannel };
  const isConjureGuildEnabled = useIsConjureGuildEnabled(obj2);
  if (channel != null) {
    type = channel.type;
  }
  let tmp6 = type === ChannelTypes.GUILD_APP;
  if (tmp6) {
    let conjureProjectId;
    if (appChannelApplication != null) {
      conjureProjectId = appChannelApplication.conjureProjectId;
    }
    tmp6 = null != conjureProjectId;
  }
  if (tmp6) {
    tmp6 = isConjureGuildEnabled;
  }
  return tmp6;
}
