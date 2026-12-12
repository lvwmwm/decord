// Module ID: 13863
// Function ID: 13864
// Name: openAppChannelToChat
// Dependencies: [5802, 9114, 2]
// Exports: default

// Module 13863 (openAppChannelToChat)
import transitionToChannel from "transitionToChannel" /* 5802 */;
import openChannelSecondaryViewChatDefault from "openChannelSecondaryViewChat" /* 9114 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/app_channels/native/openAppChannelToChat.tsx");

export default function openAppChannelToChat(id) {
  const obj = transitionToChannel;
  obj.transitionToChannel(id.id);
  openChannelSecondaryViewChatDefault(id.guild_id, id.id);
};
