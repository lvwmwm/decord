// Module ID: 20145
// Function ID: 20146
// Name: useVoiceChannelApp
// Dependencies: [5330, 1071, 5790, 504, 2]
// Exports: useCanConfigureVoiceChannelApp, useIsVoiceChannelAppEnabled, useVoiceChannelApplicationId

// Module 20145 (useVoiceChannelApp)
import ConjureGuildExperiment from "ConjureGuildExperiment" /* 5790 */;
import PermissionStore from "PermissionStore" /* 5330 */;
import Constants from "Constants" /* 1071 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

let c3;
let closure_4;
({ ChannelTypes: c3, Permissions: closure_4 } = Constants);
const result = size.fileFinishedImporting("modules/voice_channel_apps/useVoiceChannelApp.tsx");

export function useIsVoiceChannelAppEnabled(guild_id) {
  guild_id = undefined;
  const useIsConjureGuildEnabled = ConjureGuildExperiment.useIsConjureGuildEnabled;
  ConjureGuildExperiment;
  if (guild_id != null) {
    guild_id = guild_id.guild_id;
  }
  let type;
  const isConjureGuildEnabled = useIsConjureGuildEnabled({ guildId: guild_id, location: "VoiceChannelApp" });
  if (guild_id != null) {
    type = guild_id.type;
  }
  return type === constants.GUILD_VOICE && isConjureGuildEnabled;
}
export function useVoiceChannelApplicationId(guild_id) {
  guild_id = undefined;
  const useIsConjureGuildEnabled = ConjureGuildExperiment.useIsConjureGuildEnabled;
  ConjureGuildExperiment;
  if (guild_id != null) {
    guild_id = guild_id.guild_id;
  }
  let type;
  const isConjureGuildEnabled = useIsConjureGuildEnabled({ guildId: guild_id, location: "VoiceChannelApp" });
  if (guild_id != null) {
    type = guild_id.type;
  }
  let tmp6 = null;
  const tmp5 = type === constants.GUILD_VOICE && isConjureGuildEnabled;
  if (tmp5) {
    let application_id;
    if (guild_id != null) {
      application_id = guild_id.application_id;
    }
    if (application_id == null) {
      application_id = null;
    }
    tmp6 = application_id;
  }
  return tmp6;
}
export function useCanConfigureVoiceChannelApp(channel) {
  _require = channel;
  const tmp = _require;
  let guild_id;
  const useIsConjureGuildEnabled = require("ConjureGuildExperiment").useIsConjureGuildEnabled;
  const tmp3 = require("ConjureGuildExperiment");
  if (channel != null) {
    guild_id = channel.guild_id;
  }
  let type;
  const isConjureGuildEnabled = useIsConjureGuildEnabled({ guildId: guild_id, location: "VoiceChannelApp" });
  if (channel != null) {
    type = channel.type;
  }
  let stateFromStores = type === constants.GUILD_VOICE && isConjureGuildEnabled;
  const items = [PermissionStore];
  const tmpResult = tmp(504);
  if (stateFromStores) {
    stateFromStores = tmpResult.useStateFromStores(items, () => {
      const canResult = null != channel && PermissionStore.can(constants.MANAGE_CHANNELS, tmp);
      return canResult;
    });
  }
  return stateFromStores;
}
