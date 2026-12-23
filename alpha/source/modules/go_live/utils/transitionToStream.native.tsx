// Module ID: 12512
// Function ID: 12513
// Name: transitionToStream
// Dependencies: [5248, 5832, 5971, 9320, 2]
// Exports: default

// Module 12512 (transitionToStream)
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5832 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5971 */;
import PrivateChannelCallUtils from "PrivateChannelCallUtils" /* 9320 */;
import ChannelStore from "ChannelStore" /* 5248 */;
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
