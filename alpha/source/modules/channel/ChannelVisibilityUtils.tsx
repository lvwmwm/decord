// Module ID: 11595
// Function ID: 11596
// Name: ChannelVisibilityUtils
// Dependencies: [8479, 5302, 5768, 2]
// Exports: isChannelCurrentlyVisible

// Module 11595 (ChannelVisibilityUtils)
import ChannelSectionStore from "ChannelSectionStore" /* 8479 */;
import SelectedChannelStore from "SelectedChannelStore" /* 5302 */;
import SelectedGuildStore from "SelectedGuildStore" /* 5768 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/channel/ChannelVisibilityUtils.tsx");

export function isChannelCurrentlyVisible(id) {
  const channelId = SelectedChannelStore.getChannelId(SelectedGuildStore.getGuildId());
  const tmp2 = channelId === id || ChannelSectionStore.getCurrentSidebarChannelId(channelId) === id;
  return tmp2;
}
