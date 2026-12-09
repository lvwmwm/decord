// Module ID: 11980
// Function ID: 11981
// Name: transitionToStream
// Dependencies: [5053, 5634, 5772, 9077, 2]
// Exports: default

// Module 11980 (transitionToStream)
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5634 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5772 */;
import PrivateChannelCallUtils from "PrivateChannelCallUtils" /* 9077 */;
import ChannelStore from "ChannelStore" /* 5053 */;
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
