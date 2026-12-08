// Module ID: 10845
// Function ID: 10846
// Name: ChannelVisibilityUtils
// Dependencies: [8246, 5092, 5222, 2]
// Exports: isChannelCurrentlyVisible

// Module 10845 (ChannelVisibilityUtils)
import ChannelSectionStore from "ChannelSectionStore" /* 8246 */;
import SelectedChannelStore from "SelectedChannelStore" /* 5092 */;
import SelectedGuildStore from "SelectedGuildStore" /* 5222 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/channel/ChannelVisibilityUtils.tsx");

export function isChannelCurrentlyVisible(id) {
  const channelId = SelectedChannelStore.getChannelId(SelectedGuildStore.getGuildId());
  const tmp2 = channelId === id || ChannelSectionStore.getCurrentSidebarChannelId(channelId) === id;
  return tmp2;
}
