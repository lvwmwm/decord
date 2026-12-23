// Module ID: 14272
// Function ID: 14273
// Name: openAppChannelToChat
// Dependencies: [5965, 9307, 2]
// Exports: default

// Module 14272 (openAppChannelToChat)
import transitionToChannel from "transitionToChannel" /* 5965 */;
import openChannelSecondaryViewChatDefault from "openChannelSecondaryViewChat" /* 9307 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/app_channels/native/openAppChannelToChat.tsx");

export default function openAppChannelToChat(id) {
  const obj = transitionToChannel;
  obj.transitionToChannel(id.id);
  openChannelSecondaryViewChatDefault(id.guild_id, id.id);
};
