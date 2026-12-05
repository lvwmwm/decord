// Module ID: 13712
// Function ID: 13713
// Name: openAppChannelToChat
// Dependencies: [5747, 9037, 2]
// Exports: default

// Module 13712 (openAppChannelToChat)
import transitionToChannel from "transitionToChannel" /* 5747 */;
import openChannelSecondaryViewChatDefault from "openChannelSecondaryViewChat" /* 9037 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/app_channels/native/openAppChannelToChat.tsx");

export default function openAppChannelToChat(id) {
  const obj = transitionToChannel;
  obj.transitionToChannel(id.id);
  openChannelSecondaryViewChatDefault(id.guild_id, id.id);
};
