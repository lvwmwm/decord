// Module ID: 14917
// Function ID: 14918
// Name: ApplicationPresenceUtils
// Dependencies: [4950, 2]
// Exports: shouldDisableUserPresenceInChannel

// Module 14917 (ApplicationPresenceUtils)
import ChannelStore from "ChannelStore" /* 4950 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/applications/ApplicationPresenceUtils.tsx");

export function shouldDisableUserPresenceInChannel(bot, channelId) {
  let closure_0 = bot;
  const channel = ChannelStore.getChannel(channelId);
  let tmp = null != channel && bot.bot && channel.isPrivate();
  if (tmp) {
    const rawRecipients = channel.rawRecipients;
    tmp = null == rawRecipients.find((id) => id.id === id.id);
  }
  return tmp;
}
