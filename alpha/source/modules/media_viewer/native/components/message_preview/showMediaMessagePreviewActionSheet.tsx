// Module ID: 15339
// Function ID: 15340
// Name: showMediaMessagePreviewActionSheet
// Dependencies: [5250, 1392, 5835, 15340, 2128, 2]
// Exports: default

// Module 15339 (showMediaMessagePreviewActionSheet)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5835 */;
import ChannelStore from "ChannelStore" /* 5250 */;
import UserStore from "UserStore" /* 1392 */;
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
        obj.openLazy(asyncRequire(15340, dependencyMap.paths), "MediaMessagePreviewActionSheet", obj2);
      }
    }
  }
};
