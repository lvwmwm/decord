// Module ID: 12832
// Function ID: 12833
// Name: handleMessagesLongPressChannel
// Dependencies: [6014, 12776, 2]
// Exports: handleMessagesLongPressChannel

// Module 12832 (handleMessagesLongPressChannel)
import ChannelUtils from "ChannelUtils" /* 6014 */;
import showLongPressURLActionSheetDefault from "showLongPressURLActionSheet" /* 12776 */;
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
