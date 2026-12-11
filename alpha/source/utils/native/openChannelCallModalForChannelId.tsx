// Module ID: 12269
// Function ID: 12270
// Name: openChannelCallModalForChannelId
// Dependencies: [5087, 7993, 9113, 2]
// Exports: default

// Module 12269 (openChannelCallModalForChannelId)
import StageChannelModalActionCreators from "StageChannelModalActionCreators" /* 7993 */;
import PrivateChannelCallUtils from "PrivateChannelCallUtils" /* 9113 */;
import ChannelStore from "ChannelStore" /* 5087 */;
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
