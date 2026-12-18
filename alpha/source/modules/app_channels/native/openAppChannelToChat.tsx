// Module ID: 14039
// Function ID: 14040
// Name: openAppChannelToChat
// Dependencies: [5895, 9219, 2]
// Exports: default

// Module 14039 (openAppChannelToChat)
import transitionToChannel from "transitionToChannel" /* 5895 */;
import openChannelSecondaryViewChatDefault from "openChannelSecondaryViewChat" /* 9219 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/app_channels/native/openAppChannelToChat.tsx");

export default function openAppChannelToChat(id) {
  const obj = transitionToChannel;
  obj.transitionToChannel(id.id);
  openChannelSecondaryViewChatDefault(id.guild_id, id.id);
};
