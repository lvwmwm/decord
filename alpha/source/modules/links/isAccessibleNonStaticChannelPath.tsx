// Module ID: 15101
// Function ID: 15102
// Name: isAccessibleNonStaticChannelPath
// Dependencies: [5090, 5752, 2]
// Exports: default

// Module 15101 (isAccessibleNonStaticChannelPath)
import LinkUtils from "LinkUtils" /* 5752 */;
import GatedChannelStore from "GatedChannelStore" /* 5090 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/links/isAccessibleNonStaticChannelPath.tsx");

export default function isAccessibleNonStaticChannelPath(guild_id) {
  const obj = LinkUtils;
  const canViewChannelResult = obj.canViewChannel(guild_id) || GatedChannelStore.isChannelGatedAndVisible(guild_id.guild_id, guild_id.id);
  return canViewChannelResult;
};
