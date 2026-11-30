// Module ID: 12075
// Function ID: 12076
// Name: handleMessagesLongPressChannel
// Dependencies: [6802, 12076, 2]
// Exports: handleMessagesLongPressChannel

// Module 12075 (handleMessagesLongPressChannel)
import ChannelUtils from "ChannelUtils" /* 6802 */;
import showLongPressURLActionSheetDefault from "showLongPressURLActionSheet" /* 12076 */;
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
