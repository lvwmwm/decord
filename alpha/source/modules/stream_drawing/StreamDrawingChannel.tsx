// Module ID: 15451
// Function ID: 15452
// Name: StreamDrawingChannel
// Dependencies: [5035, 5057, 5396, 1071, 15452, 5768, 504, 2]
// Exports: isStreamDrawingChannelSupported, useIsStreamDrawingChannelSupported

// Module 15451 (StreamDrawingChannel)
import Constants from "Constants" /* 1071 */;
import StreamKeyUtils from "StreamKeyUtils" /* 5768 */;
import isRearchVoiceEndpoint from "isRearchVoiceEndpoint" /* 15452 */;
import ChannelStore from "ChannelStore" /* 5035 */;
import GuildStore from "GuildStore" /* 5057 */;
import RTCConnectionStore from "RTCConnectionStore" /* 5396 */;
import size from "module_2" /* 2 */;

function supportsStreamDrawing(channel, guild, rTCConnection) {
  if (rTCConnection === undefined) {
    rTCConnection = RTCConnectionStore.getRTCConnection();
  }
  let tmp3 = null != channel && !channel.isGuildStageVoice();
  if (tmp3) {
    let hasItem;
    if (guild != null) {
      const features = guild.features;
      hasItem = features.has("AV_INFRA_REARCH");
    }
    let tmp6 = hasItem;
    if (!tmp6) {
      let state;
      if (rTCConnection != null) {
        state = rTCConnection.state;
      }
      let result = state === RTCConnectionStates.RTC_CONNECTED && rTCConnection.channelId === channel.id;
      if (result) {
        const obj = isRearchVoiceEndpoint;
        result = obj.isRearchVoiceEndpoint(rTCConnection.endpoint);
      }
      tmp6 = result;
    }
    tmp3 = tmp6;
  }
  return tmp3;
}
const RTCConnectionStates = Constants.RTCConnectionStates;
let result = size.fileFinishedImporting("modules/stream_drawing/StreamDrawingChannel.tsx");

export { supportsStreamDrawing };
export function isStreamDrawingChannelSupported(streamKey) {
  const obj = StreamKeyUtils;
  const decodeStreamKeyResult = obj.decodeStreamKey(streamKey);
  const guildId = decodeStreamKeyResult.guildId;
  let guild;
  const channelId = decodeStreamKeyResult.channelId;
  if (null != guildId) {
    guild = GuildStore.getGuild(guildId);
  }
  return supportsStreamDrawing(ChannelStore.getChannel(channelId), guild);
}
export function useIsStreamDrawingChannelSupported(streamKey) {
  let channelId;
  let guildId;
  const obj = guildId(channelId[5]);
  const decodeStreamKeyResult = obj.decodeStreamKey(streamKey);
  guildId = decodeStreamKeyResult.guildId;
  channelId = decodeStreamKeyResult.channelId;
  const items = [ChannelStore, GuildStore, RTCConnectionStore];
  const items1 = [channelId, guildId];
  const obj2 = guildId(channelId[6]);
  return obj2.useStateFromStores(items, () => {
    let guild;
    const channel = ChannelStore.getChannel(channelId);
    const tmp = supportsStreamDrawing;
    if (null != guildId) {
      guild = GuildStore.getGuild(tmp3);
    }
    return tmp(channel, guild, RTCConnectionStore.getRTCConnection());
  }, items1);
}
