// Module ID: 14451
// Function ID: 14452
// Name: openAppChannelToChat
// Dependencies: [5966, 9308, 2]
// Exports: default

// Module 14451 (openAppChannelToChat)
import transitionToChannel from "transitionToChannel" /* 5966 */;
import openChannelSecondaryViewChatDefault from "openChannelSecondaryViewChat" /* 9308 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/app_channels/native/openAppChannelToChat.tsx");

export default function openAppChannelToChat(id) {
  const obj = transitionToChannel;
  obj.transitionToChannel(id.id);
  openChannelSecondaryViewChatDefault(id.guild_id, id.id);
};
