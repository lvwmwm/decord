// Module ID: 15218
// Function ID: 15219
// Name: isAccessibleNonStaticChannelPath
// Dependencies: [5148, 5806, 2]
// Exports: default

// Module 15218 (isAccessibleNonStaticChannelPath)
import LinkUtils from "LinkUtils" /* 5806 */;
import GatedChannelStore from "GatedChannelStore" /* 5148 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/links/isAccessibleNonStaticChannelPath.tsx");

export default function isAccessibleNonStaticChannelPath(guild_id) {
  const obj = LinkUtils;
  const canViewChannelResult = obj.canViewChannel(guild_id) || GatedChannelStore.isChannelGatedAndVisible(guild_id.guild_id, guild_id.id);
  return canViewChannelResult;
};
