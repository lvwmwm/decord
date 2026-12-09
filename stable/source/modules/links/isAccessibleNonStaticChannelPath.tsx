// Module ID: 5723
// Function ID: 5724
// Name: isAccessibleNonStaticChannelPath
// Dependencies: [5005, 5724, 2]
// Exports: default

// Module 5723 (isAccessibleNonStaticChannelPath)
import LinkUtils from "LinkUtils" /* 5724 */;
import GatedChannelStore from "GatedChannelStore" /* 5005 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/links/isAccessibleNonStaticChannelPath.tsx");

export default function isAccessibleNonStaticChannelPath(guild_id) {
  const obj = LinkUtils;
  const canViewChannelResult = obj.canViewChannel(guild_id) || GatedChannelStore.isChannelGatedAndVisible(guild_id.guild_id, guild_id.id);
  return canViewChannelResult;
};
