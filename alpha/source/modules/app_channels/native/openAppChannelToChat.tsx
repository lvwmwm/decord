// Module ID: 13790
// Function ID: 13791
// Name: openAppChannelToChat
// Dependencies: [5765, 9062, 2]
// Exports: default

// Module 13790 (openAppChannelToChat)
import transitionToChannel from "transitionToChannel" /* 5765 */;
import openChannelSecondaryViewChatDefault from "openChannelSecondaryViewChat" /* 9062 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/app_channels/native/openAppChannelToChat.tsx");

export default function openAppChannelToChat(id) {
  const obj = transitionToChannel;
  obj.transitionToChannel(id.id);
  openChannelSecondaryViewChatDefault(id.guild_id, id.id);
};
