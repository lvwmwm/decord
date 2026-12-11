// Module ID: 9761
// Function ID: 9762
// Name: isPrivateChannel
// Dependencies: [2]
// Exports: isPrivateChannel

// Module 9761 (isPrivateChannel)
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/app_database/modules/messages/isPrivateChannel.tsx");

export function isPrivateChannel(basicChannel) {
  return null == basicChannel.guild_id;
}
