// Module ID: 12036
// Function ID: 12037
// Name: transitionToStream
// Dependencies: [5091, 5671, 5809, 9124, 2]
// Exports: default

// Module 12036 (transitionToStream)
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5671 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5809 */;
import PrivateChannelCallUtils from "PrivateChannelCallUtils" /* 9124 */;
import ChannelStore from "ChannelStore" /* 5091 */;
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
