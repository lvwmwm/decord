// Module ID: 15561
// Function ID: 15562
// Name: isAccessibleNonStaticChannelPath
// Dependencies: [5301, 5968, 2]
// Exports: default

// Module 15561 (isAccessibleNonStaticChannelPath)
import LinkUtils from "LinkUtils" /* 5968 */;
import GatedChannelStore from "GatedChannelStore" /* 5301 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/links/isAccessibleNonStaticChannelPath.tsx");

export default function isAccessibleNonStaticChannelPath(guild_id) {
  const obj = LinkUtils;
  const canViewChannelResult = obj.canViewChannel(guild_id) || GatedChannelStore.isChannelGatedAndVisible(guild_id.guild_id, guild_id.id);
  return canViewChannelResult;
};
