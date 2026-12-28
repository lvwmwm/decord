// Module ID: 14282
// Function ID: 14283
// Name: openAppChannelToChat
// Dependencies: [5965, 9311, 2]
// Exports: default

// Module 14282 (openAppChannelToChat)
import transitionToChannel from "transitionToChannel" /* 5965 */;
import openChannelSecondaryViewChatDefault from "openChannelSecondaryViewChat" /* 9311 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/app_channels/native/openAppChannelToChat.tsx");

export default function openAppChannelToChat(id) {
  const obj = transitionToChannel;
  obj.transitionToChannel(id.id);
  openChannelSecondaryViewChatDefault(id.guild_id, id.id);
};
