// Module ID: 9856
// Function ID: 9857
// Name: isPrivateChannel
// Dependencies: [2]
// Exports: isPrivateChannel

// Module 9856 (isPrivateChannel)
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/app_database/modules/messages/isPrivateChannel.tsx");

export function isPrivateChannel(basicChannel) {
  return null == basicChannel.guild_id;
}
