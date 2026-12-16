// Module ID: 11010
// Function ID: 11011
// Name: ChannelVisibilityUtils
// Dependencies: [8381, 5214, 5342, 2]
// Exports: isChannelCurrentlyVisible

// Module 11010 (ChannelVisibilityUtils)
import ChannelSectionStore from "ChannelSectionStore" /* 8381 */;
import SelectedChannelStore from "SelectedChannelStore" /* 5214 */;
import SelectedGuildStore from "SelectedGuildStore" /* 5342 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/channel/ChannelVisibilityUtils.tsx");

export function isChannelCurrentlyVisible(id) {
  const channelId = SelectedChannelStore.getChannelId(SelectedGuildStore.getGuildId());
  const tmp2 = channelId === id || ChannelSectionStore.getCurrentSidebarChannelId(channelId) === id;
  return tmp2;
}
