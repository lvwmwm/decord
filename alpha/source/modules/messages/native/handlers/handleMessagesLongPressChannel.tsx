// Module ID: 12276
// Function ID: 12277
// Name: handleMessagesLongPressChannel
// Dependencies: [5918, 12218, 2]
// Exports: handleMessagesLongPressChannel

// Module 12276 (handleMessagesLongPressChannel)
import ChannelUtils from "ChannelUtils" /* 5918 */;
import showLongPressURLActionSheetDefault from "showLongPressURLActionSheet" /* 12218 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/messages/native/handlers/handleMessagesLongPressChannel.tsx");

export function handleMessagesLongPressChannel(data) {
  let channelId;
  let guildId;
  let messageId;
  let originalLink;
  ({ guildId, channelId, messageId, originalLink } = data.data);
  if (null != channelId) {
    if (originalLink == null) {
      const obj = ChannelUtils;
      originalLink = obj.getChannelPermalink(guildId, channelId, messageId);
    }
    if (null != originalLink) {
      const obj2 = { urlString: originalLink, guildId, channelId, messageId };
      showLongPressURLActionSheetDefault(obj2);
    }
  }
}
