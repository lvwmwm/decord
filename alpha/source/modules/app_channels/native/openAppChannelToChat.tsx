// Module ID: 13766
// Function ID: 13767
// Name: openAppChannelToChat
// Dependencies: [5751, 9046, 2]
// Exports: default

// Module 13766 (openAppChannelToChat)
import transitionToChannel from "transitionToChannel" /* 5751 */;
import openChannelSecondaryViewChatDefault from "openChannelSecondaryViewChat" /* 9046 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/app_channels/native/openAppChannelToChat.tsx");

export default function openAppChannelToChat(id) {
  const obj = transitionToChannel;
  obj.transitionToChannel(id.id);
  openChannelSecondaryViewChatDefault(id.guild_id, id.id);
};
