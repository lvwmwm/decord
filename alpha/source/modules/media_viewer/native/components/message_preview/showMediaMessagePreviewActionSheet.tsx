// Module ID: 14924
// Function ID: 14925
// Name: showMediaMessagePreviewActionSheet
// Dependencies: [5167, 1391, 5755, 14925, 2127, 2]
// Exports: default

// Module 14924 (showMediaMessagePreviewActionSheet)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5755 */;
import ChannelStore from "ChannelStore" /* 5167 */;
import UserStore from "UserStore" /* 1391 */;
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
        obj.openLazy(asyncRequire(14925, dependencyMap.paths), "MediaMessagePreviewActionSheet", obj2);
      }
    }
  }
};
