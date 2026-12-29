// Module ID: 15634
// Function ID: 15635
// Name: isAccessibleNonStaticChannelPath
// Dependencies: [5303, 5971, 2]
// Exports: default

// Module 15634 (isAccessibleNonStaticChannelPath)
import LinkUtils from "LinkUtils" /* 5971 */;
import GatedChannelStore from "GatedChannelStore" /* 5303 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/links/isAccessibleNonStaticChannelPath.tsx");

export default function isAccessibleNonStaticChannelPath(guild_id) {
  const obj = LinkUtils;
  const canViewChannelResult = obj.canViewChannel(guild_id) || GatedChannelStore.isChannelGatedAndVisible(guild_id.guild_id, guild_id.id);
  return canViewChannelResult;
};
