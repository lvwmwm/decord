// Module ID: 5666
// Function ID: 5667
// Name: isAccessibleNonStaticChannelPath
// Dependencies: [4948, 5667, 2]
// Exports: default

// Module 5666 (isAccessibleNonStaticChannelPath)
import LinkUtils from "LinkUtils" /* 5667 */;
import GatedChannelStore from "GatedChannelStore" /* 4948 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/links/isAccessibleNonStaticChannelPath.tsx");

export default function isAccessibleNonStaticChannelPath(guild_id) {
  const obj = LinkUtils;
  const canViewChannelResult = obj.canViewChannel(guild_id) || GatedChannelStore.isChannelGatedAndVisible(guild_id.guild_id, guild_id.id);
  return canViewChannelResult;
};
