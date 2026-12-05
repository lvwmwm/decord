// Module ID: 13653
// Function ID: 13654
// Name: openAppChannelToChat
// Dependencies: [5776, 9065, 2]
// Exports: default

// Module 13653 (openAppChannelToChat)
import transitionToChannel from "transitionToChannel" /* 5776 */;
import openChannelSecondaryViewChatDefault from "openChannelSecondaryViewChat" /* 9065 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/app_channels/native/openAppChannelToChat.tsx");

export default function openAppChannelToChat(id) {
  const obj = transitionToChannel;
  obj.transitionToChannel(id.id);
  openChannelSecondaryViewChatDefault(id.guild_id, id.id);
};
