// Module ID: 13758
// Function ID: 13759
// Name: openAppChannelToChat
// Dependencies: [5750, 9040, 2]
// Exports: default

// Module 13758 (openAppChannelToChat)
import transitionToChannel from "transitionToChannel" /* 5750 */;
import openChannelSecondaryViewChatDefault from "openChannelSecondaryViewChat" /* 9040 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/app_channels/native/openAppChannelToChat.tsx");

export default function openAppChannelToChat(id) {
  const obj = transitionToChannel;
  obj.transitionToChannel(id.id);
  openChannelSecondaryViewChatDefault(id.guild_id, id.id);
};
