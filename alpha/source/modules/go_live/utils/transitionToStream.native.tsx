// Module ID: 12023
// Function ID: 12024
// Name: transitionToStream
// Dependencies: [5087, 5668, 5806, 9113, 2]
// Exports: default

// Module 12023 (transitionToStream)
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5668 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5806 */;
import PrivateChannelCallUtils from "PrivateChannelCallUtils" /* 9113 */;
import ChannelStore from "ChannelStore" /* 5087 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/go_live/utils/transitionToStream.native.tsx");

export default function transitionToStream(channelId) {
  const channel = ChannelStore.getChannel(channelId.channelId);
  if (null != channel) {
    const obj = ActionSheetActionCreatorsDefault;
    obj.hideActionSheet();
    const obj2 = ModalActionCreatorsDefault;
    obj2.popAll();
    const obj3 = PrivateChannelCallUtils;
    obj3.openGuildVoiceModal(channel, "Go Live");
  }
};
