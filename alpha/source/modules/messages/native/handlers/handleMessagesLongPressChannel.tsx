// Module ID: 12072
// Function ID: 12073
// Name: handleMessagesLongPressChannel
// Dependencies: [5812, 12013, 2]
// Exports: handleMessagesLongPressChannel

// Module 12072 (handleMessagesLongPressChannel)
import ChannelUtils from "ChannelUtils" /* 5812 */;
import showLongPressURLActionSheetDefault from "showLongPressURLActionSheet" /* 12013 */;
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
