// Module ID: 14712
// Function ID: 14713
// Name: showMediaMessagePreviewActionSheet
// Dependencies: [5053, 1389, 5634, 14713, 2125, 2]
// Exports: default

// Module 14712 (showMediaMessagePreviewActionSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5634 */;
import ChannelStore from "ChannelStore" /* 5053 */;
import UserStore from "UserStore" /* 1389 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/media_viewer/native/components/message_preview/showMediaMessagePreviewActionSheet.tsx");

export default function showMediaMessagePreviewActionSheet(message) {
  message = message.message;
  const closeMediaModal = message.closeMediaModal;
  const channel = ChannelStore.getChannel(message.channelId);
  if (null != channel) {
    if (null != message) {
      const user = UserStore.getUser(message.author.id);
      if (null != user) {
        const obj2 = { channel, message, user, closeMediaModal };
        const obj = ActionSheetActionCreatorsDefault;
        obj.openLazy(asyncRequire(14713, dependencyMap.paths), "MediaMessagePreviewActionSheet", obj2);
      }
    }
  }
};
