// Module ID: 14108
// Function ID: 14109
// Name: openAppChannelToChat
// Dependencies: [5867, 9191, 2]
// Exports: default

// Module 14108 (openAppChannelToChat)
import transitionToChannel from "transitionToChannel" /* 5867 */;
import openChannelSecondaryViewChatDefault from "openChannelSecondaryViewChat" /* 9191 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/app_channels/native/openAppChannelToChat.tsx");

export default function openAppChannelToChat(id) {
  const obj = transitionToChannel;
  obj.transitionToChannel(id.id);
  openChannelSecondaryViewChatDefault(id.guild_id, id.id);
};
