// Module ID: 15198
// Function ID: 15199
// Name: isAccessibleNonStaticChannelPath
// Dependencies: [5146, 5806, 2]
// Exports: default

// Module 15198 (isAccessibleNonStaticChannelPath)
import LinkUtils from "LinkUtils" /* 5806 */;
import GatedChannelStore from "GatedChannelStore" /* 5146 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/links/isAccessibleNonStaticChannelPath.tsx");

export default function isAccessibleNonStaticChannelPath(guild_id) {
  const obj = LinkUtils;
  const canViewChannelResult = obj.canViewChannel(guild_id) || GatedChannelStore.isChannelGatedAndVisible(guild_id.guild_id, guild_id.id);
  return canViewChannelResult;
};
