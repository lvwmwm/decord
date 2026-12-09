// Module ID: 16002
// Function ID: 16003
// Name: toggleVoiceChannelChat
// Dependencies: [4950, 5909, 6991, 6187, 2]
// Exports: toggleVoiceChannelChat

// Module 16002 (toggleVoiceChannelChat)
import ChannelRTCActionCreatorsDefault from "ChannelRTCActionCreators" /* 6187 */;
import ChannelStore from "ChannelStore" /* 4950 */;
import RTCConnectionStore from "RTCConnectionStore" /* 5909 */;
import ChannelRTCStore from "ChannelRTCStore" /* 6991 */;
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
