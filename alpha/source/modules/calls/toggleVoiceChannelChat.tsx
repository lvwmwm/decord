// Module ID: 16215
// Function ID: 16216
// Name: toggleVoiceChannelChat
// Dependencies: [5067, 5428, 5412, 5779, 2]
// Exports: toggleVoiceChannelChat

// Module 16215 (toggleVoiceChannelChat)
import ChannelRTCActionCreatorsDefault from "ChannelRTCActionCreators" /* 5779 */;
import ChannelStore from "ChannelStore" /* 5067 */;
import RTCConnectionStore from "RTCConnectionStore" /* 5428 */;
import ChannelRTCStore from "ChannelRTCStore" /* 5412 */;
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
