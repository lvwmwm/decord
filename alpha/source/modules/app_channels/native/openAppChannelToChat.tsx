// Module ID: 14016
// Function ID: 14017
// Name: openAppChannelToChat
// Dependencies: [5886, 9203, 2]
// Exports: default

// Module 14016 (openAppChannelToChat)
import transitionToChannel from "transitionToChannel" /* 5886 */;
import openChannelSecondaryViewChatDefault from "openChannelSecondaryViewChat" /* 9203 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/app_channels/native/openAppChannelToChat.tsx");

export default function openAppChannelToChat(id) {
  const obj = transitionToChannel;
  obj.transitionToChannel(id.id);
  openChannelSecondaryViewChatDefault(id.guild_id, id.id);
};
