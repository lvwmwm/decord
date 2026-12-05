// Module ID: 12144
// Function ID: 12145
// Name: openChannelCallModalForChannelId
// Dependencies: [5035, 7938, 9052, 2]
// Exports: default

// Module 12144 (openChannelCallModalForChannelId)
import StageChannelModalActionCreators from "StageChannelModalActionCreators" /* 7938 */;
import PrivateChannelCallUtils from "PrivateChannelCallUtils" /* 9052 */;
import ChannelStore from "ChannelStore" /* 5035 */;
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
