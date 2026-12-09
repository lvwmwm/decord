// Module ID: 15103
// Function ID: 15104
// Name: isAccessibleNonStaticChannelPath
// Dependencies: [5092, 5754, 2]
// Exports: default

// Module 15103 (isAccessibleNonStaticChannelPath)
import LinkUtils from "LinkUtils" /* 5754 */;
import GatedChannelStore from "GatedChannelStore" /* 5092 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/links/isAccessibleNonStaticChannelPath.tsx");

export default function isAccessibleNonStaticChannelPath(guild_id) {
  const obj = LinkUtils;
  const canViewChannelResult = obj.canViewChannel(guild_id) || GatedChannelStore.isChannelGatedAndVisible(guild_id.guild_id, guild_id.id);
  return canViewChannelResult;
};
