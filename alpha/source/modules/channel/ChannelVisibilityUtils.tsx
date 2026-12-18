// Module ID: 11041
// Function ID: 11042
// Name: ChannelVisibilityUtils
// Dependencies: [8406, 5231, 5697, 2]
// Exports: isChannelCurrentlyVisible

// Module 11041 (ChannelVisibilityUtils)
import ChannelSectionStore from "ChannelSectionStore" /* 8406 */;
import SelectedChannelStore from "SelectedChannelStore" /* 5231 */;
import SelectedGuildStore from "SelectedGuildStore" /* 5697 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/channel/ChannelVisibilityUtils.tsx");

export function isChannelCurrentlyVisible(id) {
  const channelId = SelectedChannelStore.getChannelId(SelectedGuildStore.getGuildId());
  const tmp2 = channelId === id || ChannelSectionStore.getCurrentSidebarChannelId(channelId) === id;
  return tmp2;
}
