// Module ID: 12226
// Function ID: 12227
// Name: transitionToStream
// Dependencies: [5179, 5764, 5903, 9234, 2]
// Exports: default

// Module 12226 (transitionToStream)
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5764 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5903 */;
import PrivateChannelCallUtils from "PrivateChannelCallUtils" /* 9234 */;
import ChannelStore from "ChannelStore" /* 5179 */;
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
