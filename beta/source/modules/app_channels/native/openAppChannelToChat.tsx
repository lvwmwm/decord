// Module ID: 14270
// Function ID: 14271
// Name: openAppChannelToChat
// Dependencies: [5963, 9305, 2]
// Exports: default

// Module 14270 (openAppChannelToChat)
import transitionToChannel from "transitionToChannel" /* 5963 */;
import openChannelSecondaryViewChatDefault from "openChannelSecondaryViewChat" /* 9305 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/app_channels/native/openAppChannelToChat.tsx");

export default function openAppChannelToChat(id) {
  const obj = transitionToChannel;
  obj.transitionToChannel(id.id);
  openChannelSecondaryViewChatDefault(id.guild_id, id.id);
};
