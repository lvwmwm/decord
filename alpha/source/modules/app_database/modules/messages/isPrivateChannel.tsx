// Module ID: 9719
// Function ID: 9720
// Name: isPrivateChannel
// Dependencies: [2]
// Exports: isPrivateChannel

// Module 9719 (isPrivateChannel)
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/app_database/modules/messages/isPrivateChannel.tsx");

export function isPrivateChannel(basicChannel) {
  return null == basicChannel.guild_id;
}
