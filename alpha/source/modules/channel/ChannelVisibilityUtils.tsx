// Module ID: 10799
// Function ID: 10800
// Name: ChannelVisibilityUtils
// Dependencies: [8238, 5089, 5219, 2]
// Exports: isChannelCurrentlyVisible

// Module 10799 (ChannelVisibilityUtils)
import ChannelSectionStore from "ChannelSectionStore" /* 8238 */;
import SelectedChannelStore from "SelectedChannelStore" /* 5089 */;
import SelectedGuildStore from "SelectedGuildStore" /* 5219 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/channel/ChannelVisibilityUtils.tsx");

export function isChannelCurrentlyVisible(id) {
  const channelId = SelectedChannelStore.getChannelId(SelectedGuildStore.getGuildId());
  const tmp2 = channelId === id || ChannelSectionStore.getCurrentSidebarChannelId(channelId) === id;
  return tmp2;
}
