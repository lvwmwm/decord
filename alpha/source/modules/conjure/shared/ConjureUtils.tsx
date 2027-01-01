// Module ID: 7906
// Function ID: 7907
// Name: ConjureUtils
// Dependencies: [2174, 5329, 5262, 5330, 5768, 1071, 5553, 5791, 7907, 2]
// Exports: canAccessConjure, canStartConjureProject, conjureSettingChannels, conjureSettingsGuildId, eligibleConjureGuilds, findConjureChannelId, getConjureProjectAccessSettings, hasEligibleConjureGuild, isConjureChannelCandidate, isConjureGuildEligible, isConjureProjectInGuild, resolveConjureWorkspaceGuildId, useIsConjureChannelCandidate

// Module 7906 (ConjureUtils)
import ConjureProjectTypes from "ConjureProjectTypes" /* 5553 */;
import ConjureGuildExperiment from "ConjureGuildExperiment" /* 5791 */;
import useAppChannelApplication from "useAppChannelApplication" /* 7907 */;
import ApplicationStore from "ApplicationStore" /* 2174 */;
import GuildChannelStore_mod from "GuildChannelStore" /* 5329 */;
import GuildStore from "GuildStore" /* 5262 */;
import PermissionStore from "PermissionStore" /* 5330 */;
import SelectedGuildStore from "SelectedGuildStore" /* 5768 */;
import Constants from "Constants" /* 1071 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

let ChannelTypes;
let c3;
let c9;
let closure_4;
const f95896 = (guildId) => {
  const obj = ConjureGuildExperiment;
  const obj2 = { guildId: guildId.id, location: _location };
  return obj.isConjureGuildEnabled(obj2);
};
const f95897 = (id, id2) => {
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
export function isConjureProjectInGuild(guild_id, arg1) {
  let tmp = null != guild_id;
  if (tmp) {
    let tmp3 = guild_id.guild_id === arg1 || guild_id.preview_guild_id === arg1;
    if (!tmp3) {
      tmp3 = null == guild_id.guild_id && null == guild_id.preview_guild_id;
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
  const found = arr.filter(f95896);
  return found.sort(f95897);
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
  const found = guildsArray.filter(f95896);
  id = undefined;
  const first = found.sort(f95897)[0];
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
  let tmp8;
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
  if (type === ChannelTypes.DM) {
    let conjureProjectId;
    if (appChannelApplication != null) {
      conjureProjectId = appChannelApplication.conjureProjectId;
    }
    tmp8 = null != conjureProjectId;
  } else {
    let type1;
    if (channel != null) {
      type1 = channel.type;
    }
    tmp8 = type1 === tmp6.GUILD_APP;
    if (tmp8) {
      let conjureProjectId1;
      if (appChannelApplication != null) {
        conjureProjectId1 = appChannelApplication.conjureProjectId;
      }
      tmp8 = null != conjureProjectId1;
    }
    if (tmp8) {
      tmp8 = isConjureGuildEnabled;
    }
  }
  return tmp8;
}
