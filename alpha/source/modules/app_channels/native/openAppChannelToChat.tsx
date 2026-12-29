// Module ID: 14350
// Function ID: 14351
// Name: openAppChannelToChat
// Dependencies: [5966, 9311, 2]
// Exports: default

// Module 14350 (openAppChannelToChat)
import transitionToChannel from "transitionToChannel" /* 5966 */;
import openChannelSecondaryViewChatDefault from "openChannelSecondaryViewChat" /* 9311 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/app_channels/native/openAppChannelToChat.tsx");

export default function openAppChannelToChat(id) {
  const obj = transitionToChannel;
  obj.transitionToChannel(id.id);
  openChannelSecondaryViewChatDefault(id.guild_id, id.id);
};
