// Module ID: 14798
// Function ID: 14799
// Name: showMediaMessagePreviewActionSheet
// Dependencies: [5093, 1389, 5671, 14799, 2125, 2]
// Exports: default

// Module 14798 (showMediaMessagePreviewActionSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5671 */;
import ChannelStore from "ChannelStore" /* 5093 */;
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
        obj.openLazy(asyncRequire(14799, dependencyMap.paths), "MediaMessagePreviewActionSheet", obj2);
      }
    }
  }
};
