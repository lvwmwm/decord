// Module ID: 15574
// Function ID: 15575
// Name: isAccessibleNonStaticChannelPath
// Dependencies: [5303, 5970, 2]
// Exports: default

// Module 15574 (isAccessibleNonStaticChannelPath)
import LinkUtils from "LinkUtils" /* 5970 */;
import GatedChannelStore from "GatedChannelStore" /* 5303 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/links/isAccessibleNonStaticChannelPath.tsx");

export default function isAccessibleNonStaticChannelPath(guild_id) {
  const obj = LinkUtils;
  const canViewChannelResult = obj.canViewChannel(guild_id) || GatedChannelStore.isChannelGatedAndVisible(guild_id.guild_id, guild_id.id);
  return canViewChannelResult;
};
