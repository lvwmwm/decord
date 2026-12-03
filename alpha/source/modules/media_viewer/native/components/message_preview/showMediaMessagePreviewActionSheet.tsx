// Module ID: 14500
// Function ID: 14501
// Name: showMediaMessagePreviewActionSheet
// Dependencies: [5003, 1388, 5581, 14501, 2123, 2]
// Exports: default

// Module 14500 (showMediaMessagePreviewActionSheet)
import asyncRequire from "asyncRequire" /* 2123 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5581 */;
import ChannelStore from "ChannelStore" /* 5003 */;
import UserStore from "UserStore" /* 1388 */;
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
        obj.openLazy(asyncRequire(14501, dependencyMap.paths), "MediaMessagePreviewActionSheet", obj2);
      }
    }
  }
};
