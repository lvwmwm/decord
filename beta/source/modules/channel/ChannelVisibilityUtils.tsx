// Module ID: 10664
// Function ID: 10665
// Name: ChannelVisibilityUtils
// Dependencies: [7010, 5004, 5134, 2]
// Exports: isChannelCurrentlyVisible

// Module 10664 (ChannelVisibilityUtils)
import ChannelSectionStore from "ChannelSectionStore" /* 7010 */;
import SelectedChannelStore from "SelectedChannelStore" /* 5004 */;
import SelectedGuildStore from "SelectedGuildStore" /* 5134 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/channel/ChannelVisibilityUtils.tsx");

export function isChannelCurrentlyVisible(id) {
  const channelId = SelectedChannelStore.getChannelId(SelectedGuildStore.getGuildId());
  const tmp2 = channelId === id || ChannelSectionStore.getCurrentSidebarChannelId(channelId) === id;
  return tmp2;
}
