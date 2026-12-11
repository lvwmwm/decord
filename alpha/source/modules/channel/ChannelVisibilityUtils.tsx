// Module ID: 10911
// Function ID: 10912
// Name: ChannelVisibilityUtils
// Dependencies: [8303, 5145, 5274, 2]
// Exports: isChannelCurrentlyVisible

// Module 10911 (ChannelVisibilityUtils)
import ChannelSectionStore from "ChannelSectionStore" /* 8303 */;
import SelectedChannelStore from "SelectedChannelStore" /* 5145 */;
import SelectedGuildStore from "SelectedGuildStore" /* 5274 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/channel/ChannelVisibilityUtils.tsx");

export function isChannelCurrentlyVisible(id) {
  const channelId = SelectedChannelStore.getChannelId(SelectedGuildStore.getGuildId());
  const tmp2 = channelId === id || ChannelSectionStore.getCurrentSidebarChannelId(channelId) === id;
  return tmp2;
}
