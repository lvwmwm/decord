// Module ID: 13830
// Function ID: 13831
// Name: openAppChannelToChat
// Dependencies: [5799, 9098, 2]
// Exports: default

// Module 13830 (openAppChannelToChat)
import transitionToChannel from "transitionToChannel" /* 5799 */;
import openChannelSecondaryViewChatDefault from "openChannelSecondaryViewChat" /* 9098 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/app_channels/native/openAppChannelToChat.tsx");

export default function openAppChannelToChat(id) {
  const obj = transitionToChannel;
  obj.transitionToChannel(id.id);
  openChannelSecondaryViewChatDefault(id.guild_id, id.id);
};
