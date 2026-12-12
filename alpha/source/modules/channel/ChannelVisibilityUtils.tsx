// Module ID: 10924
// Function ID: 10925
// Name: ChannelVisibilityUtils
// Dependencies: [8308, 5147, 5276, 2]
// Exports: isChannelCurrentlyVisible

// Module 10924 (ChannelVisibilityUtils)
import ChannelSectionStore from "ChannelSectionStore" /* 8308 */;
import SelectedChannelStore from "SelectedChannelStore" /* 5147 */;
import SelectedGuildStore from "SelectedGuildStore" /* 5276 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/channel/ChannelVisibilityUtils.tsx");

export function isChannelCurrentlyVisible(id) {
  const channelId = SelectedChannelStore.getChannelId(SelectedGuildStore.getGuildId());
  const tmp2 = channelId === id || ChannelSectionStore.getCurrentSidebarChannelId(channelId) === id;
  return tmp2;
}
