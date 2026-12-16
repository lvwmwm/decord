// Module ID: 16345
// Function ID: 16346
// Name: toggleVoiceChannelChat
// Dependencies: [5037, 5398, 5382, 5753, 2]
// Exports: toggleVoiceChannelChat

// Module 16345 (toggleVoiceChannelChat)
import ChannelRTCActionCreatorsDefault from "ChannelRTCActionCreators" /* 5753 */;
import ChannelStore from "ChannelStore" /* 5037 */;
import RTCConnectionStore from "RTCConnectionStore" /* 5398 */;
import ChannelRTCStore from "ChannelRTCStore" /* 5382 */;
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
