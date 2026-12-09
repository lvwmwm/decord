// Module ID: 15537
// Function ID: 15538
// Name: StreamDrawingExperiment
// Dependencies: [5053, 5075, 5413, 1071, 1453, 504, 15535, 2]
// Exports: getIsStreamDrawingEnabled, useIsStreamDrawingEnabled

// Module 15537 (StreamDrawingExperiment)
import Constants from "Constants" /* 1071 */;
import StreamDrawingChannel from "StreamDrawingChannel" /* 15535 */;
import ChannelStore from "ChannelStore" /* 5053 */;
import GuildStore from "GuildStore" /* 5075 */;
import RTCConnectionStore from "RTCConnectionStore" /* 5413 */;
import ApexExperiment_mod from "ApexExperiment" /* 1453 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const EMPTY_STRING_SNOWFLAKE_ID = Constants.EMPTY_STRING_SNOWFLAKE_ID;
let ApexExperiment = ApexExperiment_mod;
let obj = { name: "2026-11-stream-drawing", kind: "user", defaultConfig: { enabled: false }, variations: { 0: { enabled: false }, 1: { enabled: true } } };
const apexExperiment = ApexExperiment.createApexExperiment(obj);
ApexExperiment = ApexExperiment_mod;
let obj2 = { name: "2026-11-stream-drawing-guild", kind: "guild", defaultConfig: { enabled: false }, variations: { 0: { enabled: false }, 1: { enabled: true } } };
const apexExperiment1 = ApexExperiment.createApexExperiment(obj2);
const result = size.fileFinishedImporting("modules/stream_drawing/StreamDrawingExperiment.tsx");

export const StreamDrawingExperiment = apexExperiment;
export const StreamDrawingGuildExperiment = apexExperiment1;
export function useIsStreamDrawingEnabled(arg0, location) {
  let closure_0;
  let guildId;
  let supported;
  _require = arg0;
  let obj = require("get initialized");
  const items = [ChannelStore, GuildStore, RTCConnectionStore];
  const items1 = [arg0];
  const stateFromStoresObject = obj.useStateFromStoresObject(items, () => {
    let guild;
    let supportsStreamDrawing;
    const channel = ChannelStore.getChannel(closure_0);
    let guild_id;
    if (channel != null) {
      guild_id = channel.guild_id;
    }
    let guild_id1;
    const obj = { guildId: guild_id, supported: supportsStreamDrawing(channel, guild, RTCConnectionStore.getRTCConnection()) };
    supportsStreamDrawing = StreamDrawingChannel.supportsStreamDrawing;
    const getGuild = GuildStore.getGuild;
    StreamDrawingChannel;
    if (channel != null) {
      guild_id1 = channel.guild_id;
    }
    guild = getGuild(guild_id1);
    return obj;
  }, items1);
  ({ guildId, supported } = stateFromStoresObject);
  const obj2 = { location };
  const config = apexExperiment.useConfig(obj2, { autoTrackExposure: supported });
  if (supported) {
    let enabled = config.enabled;
    if (!enabled) {
      enabled = null != guildId && tmp5.enabled;
    }
    supported = enabled;
  }
  return supported;
}
export function getIsStreamDrawingEnabled(channelId, LocalVoiceStateManager, arg2) {
  let flag = arg2;
  if (arg2 === undefined) {
    flag = true;
  }
  const channel = ChannelStore.getChannel(channelId);
  let guild_id;
  if (channel != null) {
    guild_id = channel.guild_id;
  }
  const obj = StreamDrawingChannel;
  if (obj.supportsStreamDrawing(channel, GuildStore.getGuild(guild_id))) {
    let config1;
    const obj2 = { location: LocalVoiceStateManager };
    const obj3 = { autoTrackExposure: flag };
    const config = apexExperiment.getConfig(obj2, obj3);
    if (null != guild_id) {
      const obj4 = { guildId: guild_id, location: LocalVoiceStateManager };
      const obj5 = { autoTrackExposure: flag };
      config1 = apexExperiment1.getConfig(obj4, obj5);
    }
    let enabled = config.enabled;
    if (!enabled) {
      let enabled1;
      if (config1 != null) {
        enabled1 = config1.enabled;
      }
      enabled = true === enabled1;
    }
    return enabled;
  } else {
    return false;
  }
}
