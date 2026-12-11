// Module ID: 14756
// Function ID: 14757
// Name: showMediaMessagePreviewActionSheet
// Dependencies: [5087, 1389, 5668, 14757, 2125, 2]
// Exports: default

// Module 14756 (showMediaMessagePreviewActionSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5668 */;
import ChannelStore from "ChannelStore" /* 5087 */;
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
        obj.openLazy(asyncRequire(14757, dependencyMap.paths), "MediaMessagePreviewActionSheet", obj2);
      }
    }
  }
};
