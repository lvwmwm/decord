// Module ID: 14678
// Function ID: 14679
// Name: showMediaMessagePreviewActionSheet
// Dependencies: [5035, 1389, 5617, 14679, 2124, 2]
// Exports: default

// Module 14678 (showMediaMessagePreviewActionSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5617 */;
import ChannelStore from "ChannelStore" /* 5035 */;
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
        obj.openLazy(asyncRequire(14679, dependencyMap.paths), "MediaMessagePreviewActionSheet", obj2);
      }
    }
  }
};
