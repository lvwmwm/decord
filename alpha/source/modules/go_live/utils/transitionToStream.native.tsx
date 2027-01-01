// Module ID: 12743
// Function ID: 12744
// Name: transitionToStream
// Dependencies: [5250, 5835, 5974, 9326, 2]
// Exports: default

// Module 12743 (transitionToStream)
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5835 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5974 */;
import PrivateChannelCallUtils from "PrivateChannelCallUtils" /* 9326 */;
import ChannelStore from "ChannelStore" /* 5250 */;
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
