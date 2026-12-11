// Module ID: 16426
// Function ID: 16427
// Name: toggleVoiceChannelChat
// Dependencies: [5087, 5447, 5431, 5802, 2]
// Exports: toggleVoiceChannelChat

// Module 16426 (toggleVoiceChannelChat)
import ChannelRTCActionCreatorsDefault from "ChannelRTCActionCreators" /* 5802 */;
import ChannelStore from "ChannelStore" /* 5087 */;
import RTCConnectionStore from "RTCConnectionStore" /* 5447 */;
import ChannelRTCStore from "ChannelRTCStore" /* 5431 */;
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
