// Module ID: 16147
// Function ID: 16148
// Name: toggleVoiceChannelChat
// Dependencies: [5003, 5364, 5348, 5715, 2]
// Exports: toggleVoiceChannelChat

// Module 16147 (toggleVoiceChannelChat)
import ChannelRTCActionCreatorsDefault from "ChannelRTCActionCreators" /* 5715 */;
import ChannelStore from "ChannelStore" /* 5003 */;
import RTCConnectionStore from "RTCConnectionStore" /* 5364 */;
import ChannelRTCStore from "ChannelRTCStore" /* 5348 */;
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
