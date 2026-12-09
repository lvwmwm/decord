// Module ID: 15139
// Function ID: 15140
// Name: isAccessibleNonStaticChannelPath
// Dependencies: [5108, 5769, 2]
// Exports: default

// Module 15139 (isAccessibleNonStaticChannelPath)
import LinkUtils from "LinkUtils" /* 5769 */;
import GatedChannelStore from "GatedChannelStore" /* 5108 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/links/isAccessibleNonStaticChannelPath.tsx");

export default function isAccessibleNonStaticChannelPath(guild_id) {
  const obj = LinkUtils;
  const canViewChannelResult = obj.canViewChannel(guild_id) || GatedChannelStore.isChannelGatedAndVisible(guild_id.guild_id, guild_id.id);
  return canViewChannelResult;
};
