// Module ID: 11936
// Function ID: 11937
// Name: transitionToStream
// Dependencies: [5035, 5617, 5755, 9053, 2]
// Exports: default

// Module 11936 (transitionToStream)
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5617 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5755 */;
import PrivateChannelCallUtils from "PrivateChannelCallUtils" /* 9053 */;
import ChannelStore from "ChannelStore" /* 5035 */;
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
