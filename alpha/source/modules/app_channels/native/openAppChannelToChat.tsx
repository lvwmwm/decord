// Module ID: 13948
// Function ID: 13949
// Name: openAppChannelToChat
// Dependencies: [5871, 9191, 2]
// Exports: default

// Module 13948 (openAppChannelToChat)
import transitionToChannel from "transitionToChannel" /* 5871 */;
import openChannelSecondaryViewChatDefault from "openChannelSecondaryViewChat" /* 9191 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/app_channels/native/openAppChannelToChat.tsx");

export default function openAppChannelToChat(id) {
  const obj = transitionToChannel;
  obj.transitionToChannel(id.id);
  openChannelSecondaryViewChatDefault(id.guild_id, id.id);
};
