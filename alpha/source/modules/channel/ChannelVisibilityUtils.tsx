// Module ID: 11366
// Function ID: 11367
// Name: ChannelVisibilityUtils
// Dependencies: [8476, 5300, 5765, 2]
// Exports: isChannelCurrentlyVisible

// Module 11366 (ChannelVisibilityUtils)
import ChannelSectionStore from "ChannelSectionStore" /* 8476 */;
import SelectedChannelStore from "SelectedChannelStore" /* 5300 */;
import SelectedGuildStore from "SelectedGuildStore" /* 5765 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/channel/ChannelVisibilityUtils.tsx");

export function isChannelCurrentlyVisible(id) {
  const channelId = SelectedChannelStore.getChannelId(SelectedGuildStore.getGuildId());
  const tmp2 = channelId === id || ChannelSectionStore.getCurrentSidebarChannelId(channelId) === id;
  return tmp2;
}
