// Module ID: 15027
// Function ID: 15028
// Name: showMediaMessagePreviewActionSheet
// Dependencies: [5151, 1391, 5736, 15028, 2127, 2]
// Exports: default

// Module 15027 (showMediaMessagePreviewActionSheet)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5736 */;
import ChannelStore from "ChannelStore" /* 5151 */;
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
        obj.openLazy(asyncRequire(15028, dependencyMap.paths), "MediaMessagePreviewActionSheet", obj2);
      }
    }
  }
};
