// Module ID: 16444
// Function ID: 16445
// Name: toggleVoiceChannelChat
// Dependencies: [5091, 5451, 5435, 5805, 2]
// Exports: toggleVoiceChannelChat

// Module 16444 (toggleVoiceChannelChat)
import ChannelRTCActionCreatorsDefault from "ChannelRTCActionCreators" /* 5805 */;
import ChannelStore from "ChannelStore" /* 5091 */;
import RTCConnectionStore from "RTCConnectionStore" /* 5451 */;
import ChannelRTCStore from "ChannelRTCStore" /* 5435 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/calls/toggleVoiceChannelChat.tsx");

export function toggleVoiceChannelChat(open) {
  const obj = RTCConnectionStore;
  if (RTCConnectionStore.isConnected()) {
    const channelId = obj.getChannelId();
    if (null == channelId) {
      return null;
    } else {
      const channel = ChannelStore.getChannel(channelId);
      if (null != channel) {
        if (channel.isGuildVoice()) {
          let tmp3 = open;
          if (open == null) {
            tmp3 = !ChannelRTCStore.getChatOpen(channelId);
          }
          const obj3 = ChannelRTCActionCreatorsDefault;
          obj3.updateChatOpen(channelId, tmp3);
          return { channelId, chatOpen: tmp3 };
        }
      }
      return null;
    }
  } else {
    return null;
  }
}
