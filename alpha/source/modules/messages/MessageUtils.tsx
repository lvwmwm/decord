// Module ID: 11038
// Function ID: 11039
// Name: MessageUtils
// Dependencies: [5179, 1391, 5998, 2]
// Exports: canViewPotentiallyNSFWChannel, getGuildIdFromMessage

// Module 11038 (MessageUtils)
import AgeGateUtils from "AgeGateUtils" /* 5998 */;
import ChannelStore from "ChannelStore" /* 5179 */;
import UserStore from "UserStore" /* 1391 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/messages/MessageUtils.tsx");

export function canViewPotentiallyNSFWChannel(channel_id) {
  const currentUser = UserStore.getCurrentUser();
  const channel = ChannelStore.getChannel(channel_id);
  let tmp3 = null != currentUser && null != channel;
  if (tmp3) {
    const obj = AgeGateUtils;
    tmp3 = !obj.isChannelContentGated(channel);
  }
  return tmp3;
}
export function getGuildIdFromMessage(channel_id) {
  const channel = ChannelStore.getChannel(channel_id.channel_id);
  let guild_id;
  if (channel != null) {
    guild_id = channel.guild_id;
  }
  return guild_id;
}
