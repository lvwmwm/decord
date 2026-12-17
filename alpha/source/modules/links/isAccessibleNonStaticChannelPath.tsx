// Module ID: 15349
// Function ID: 15350
// Name: isAccessibleNonStaticChannelPath
// Dependencies: [5220, 5891, 2]
// Exports: default

// Module 15349 (isAccessibleNonStaticChannelPath)
import LinkUtils from "LinkUtils" /* 5891 */;
import GatedChannelStore from "GatedChannelStore" /* 5220 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/links/isAccessibleNonStaticChannelPath.tsx");

export default function isAccessibleNonStaticChannelPath(guild_id) {
  const obj = LinkUtils;
  const canViewChannelResult = obj.canViewChannel(guild_id) || GatedChannelStore.isChannelGatedAndVisible(guild_id.guild_id, guild_id.id);
  return canViewChannelResult;
};
