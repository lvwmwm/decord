// Module ID: 13586
// Function ID: 13587
// Name: openAppChannelToChat
// Dependencies: [5712, 9001, 2]
// Exports: default

// Module 13586 (openAppChannelToChat)
import transitionToChannel from "transitionToChannel" /* 5712 */;
import openChannelSecondaryViewChatDefault from "openChannelSecondaryViewChat" /* 9001 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/app_channels/native/openAppChannelToChat.tsx");

export default function openAppChannelToChat(id) {
  const obj = transitionToChannel;
  obj.transitionToChannel(id.id);
  openChannelSecondaryViewChatDefault(id.guild_id, id.id);
};
