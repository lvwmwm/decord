// Module ID: 15183
// Function ID: 15184
// Name: isAccessibleNonStaticChannelPath
// Dependencies: [5142, 5803, 2]
// Exports: default

// Module 15183 (isAccessibleNonStaticChannelPath)
import LinkUtils from "LinkUtils" /* 5803 */;
import GatedChannelStore from "GatedChannelStore" /* 5142 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/links/isAccessibleNonStaticChannelPath.tsx");

export default function isAccessibleNonStaticChannelPath(guild_id) {
  const obj = LinkUtils;
  const canViewChannelResult = obj.canViewChannel(guild_id) || GatedChannelStore.isChannelGatedAndVisible(guild_id.guild_id, guild_id.id);
  return canViewChannelResult;
};
