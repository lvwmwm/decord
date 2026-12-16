// Module ID: 15312
// Function ID: 15313
// Name: isAccessibleNonStaticChannelPath
// Dependencies: [5215, 5875, 2]
// Exports: default

// Module 15312 (isAccessibleNonStaticChannelPath)
import LinkUtils from "LinkUtils" /* 5875 */;
import GatedChannelStore from "GatedChannelStore" /* 5215 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/links/isAccessibleNonStaticChannelPath.tsx");

export default function isAccessibleNonStaticChannelPath(guild_id) {
  const obj = LinkUtils;
  const canViewChannelResult = obj.canViewChannel(guild_id) || GatedChannelStore.isChannelGatedAndVisible(guild_id.guild_id, guild_id.id);
  return canViewChannelResult;
};
