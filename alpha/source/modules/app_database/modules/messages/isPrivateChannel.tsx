// Module ID: 9964
// Function ID: 9965
// Name: isPrivateChannel
// Dependencies: [2]
// Exports: isPrivateChannel

// Module 9964 (isPrivateChannel)
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/app_database/modules/messages/isPrivateChannel.tsx");

export function isPrivateChannel(basicChannel) {
  return null == basicChannel.guild_id;
}
