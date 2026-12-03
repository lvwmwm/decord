// Module ID: 14917
// Function ID: 14918
// Name: isAccessibleNonStaticChannelPath
// Dependencies: [5058, 5716, 2]
// Exports: default

// Module 14917 (isAccessibleNonStaticChannelPath)
import LinkUtils from "LinkUtils" /* 5716 */;
import GatedChannelStore from "GatedChannelStore" /* 5058 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/links/isAccessibleNonStaticChannelPath.tsx");

export default function isAccessibleNonStaticChannelPath(guild_id) {
  const obj = LinkUtils;
  const canViewChannelResult = obj.canViewChannel(guild_id) || GatedChannelStore.isChannelGatedAndVisible(guild_id.guild_id, guild_id.id);
  return canViewChannelResult;
};
