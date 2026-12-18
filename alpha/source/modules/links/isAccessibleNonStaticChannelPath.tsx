// Module ID: 15378
// Function ID: 15379
// Name: isAccessibleNonStaticChannelPath
// Dependencies: [5232, 5900, 2]
// Exports: default

// Module 15378 (isAccessibleNonStaticChannelPath)
import LinkUtils from "LinkUtils" /* 5900 */;
import GatedChannelStore from "GatedChannelStore" /* 5232 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/links/isAccessibleNonStaticChannelPath.tsx");

export default function isAccessibleNonStaticChannelPath(guild_id) {
  const obj = LinkUtils;
  const canViewChannelResult = obj.canViewChannel(guild_id) || GatedChannelStore.isChannelGatedAndVisible(guild_id.guild_id, guild_id.id);
  return canViewChannelResult;
};
