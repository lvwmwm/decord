// Module ID: 9715
// Function ID: 9716
// Name: isPrivateChannel
// Dependencies: [2]
// Exports: isPrivateChannel

// Module 9715 (isPrivateChannel)
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/app_database/modules/messages/isPrivateChannel.tsx");

export function isPrivateChannel(basicChannel) {
  return null == basicChannel.guild_id;
}
