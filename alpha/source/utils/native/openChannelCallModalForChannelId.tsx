// Module ID: 12226
// Function ID: 12227
// Name: openChannelCallModalForChannelId
// Dependencies: [5053, 7957, 9077, 2]
// Exports: default

// Module 12226 (openChannelCallModalForChannelId)
import StageChannelModalActionCreators from "StageChannelModalActionCreators" /* 7957 */;
import PrivateChannelCallUtils from "PrivateChannelCallUtils" /* 9077 */;
import ChannelStore from "ChannelStore" /* 5053 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("utils/native/openChannelCallModalForChannelId.tsx");

export default function openChannelCallModalForChannelId(arg0, arg1) {
  const channel = ChannelStore.getChannel(arg0);
  if (null != channel) {
    let tmp = arg1 && channel.isGuildStageVoice();
    if (tmp) {
      const obj2 = StageChannelModalActionCreators;
      tmp = false === obj2.connectToStage(channel);
    }
    if (!tmp) {
      const obj3 = PrivateChannelCallUtils;
      obj3.openChannelCallModal(channel);
    }
  }
};
