// Module ID: 15437
// Function ID: 15438
// Name: isAccessibleNonStaticChannelPath
// Dependencies: [5204, 5872, 2]
// Exports: default

// Module 15437 (isAccessibleNonStaticChannelPath)
import LinkUtils from "LinkUtils" /* 5872 */;
import GatedChannelStore from "GatedChannelStore" /* 5204 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/links/isAccessibleNonStaticChannelPath.tsx");

export default function isAccessibleNonStaticChannelPath(guild_id) {
  const obj = LinkUtils;
  const canViewChannelResult = obj.canViewChannel(guild_id) || GatedChannelStore.isChannelGatedAndVisible(guild_id.guild_id, guild_id.id);
  return canViewChannelResult;
};
