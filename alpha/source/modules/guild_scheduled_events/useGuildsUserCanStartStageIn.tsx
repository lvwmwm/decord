// Module ID: 9130
// Function ID: 9131
// Name: useGuildsUserCanStartStageIn
// Dependencies: [5148, 5150, 5075, 504, 2]
// Exports: useChannelsUserCanStartStageIn

// Module 9130 (useGuildsUserCanStartStageIn)
import GuildChannelStore2 from "GuildChannelStore" /* 5148 */;
import PermissionStore from "PermissionStore" /* 5150 */;
import size from "module_2" /* 2 */;

const GuildChannelStore = GuildChannelStore2;

const GUILD_VOCAL_CHANNELS_KEY = GuildChannelStore2.GUILD_VOCAL_CHANNELS_KEY;
const result = size.fileFinishedImporting("modules/guild_scheduled_events/useGuildsUserCanStartStageIn.tsx");

export function useChannelsUserCanStartStageIn(guild) {
  let id;
  if (guild != null) {
    id = guild.id;
  }
  if (id == null) {
    id = null;
  }
  let obj = id(504);
  const items = [GuildChannelStore, PermissionStore];
  const items1 = [id];
  return obj.useStateFromStoresArray(items, () => {
    const arr = GuildChannelStore.getChannels(id)[GUILD_VOCAL_CHANNELS_KEY];
    return arr.reduce((arr, channel) => {
      channel = channel.channel;
      if (channel.isGuildStageVoice()) {
        const channel2 = channel.channel;
        const obj = closure_1_4;
        if (closure_1_4 !== undefined) {
          const canResult = channel2.isGuildStageVoice() && obj.can(id(closure_1_1[2]).MODERATE_STAGE_CHANNEL_PERMISSIONS, channel2);
          if (canResult) {
            arr.push(channel);
          }
        }
      }
      return arr;
    }, []);
  }, items1);
}
