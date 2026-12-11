// Module ID: 10900
// Function ID: 10901
// Name: ChannelVisibilityUtils
// Dependencies: [8298, 5141, 5270, 2]
// Exports: isChannelCurrentlyVisible

// Module 10900 (ChannelVisibilityUtils)
import ChannelSectionStore from "ChannelSectionStore" /* 8298 */;
import SelectedChannelStore from "SelectedChannelStore" /* 5141 */;
import SelectedGuildStore from "SelectedGuildStore" /* 5270 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/channel/ChannelVisibilityUtils.tsx");

export function isChannelCurrentlyVisible(id) {
  const channelId = SelectedChannelStore.getChannelId(SelectedGuildStore.getGuildId());
  const tmp2 = channelId === id || ChannelSectionStore.getCurrentSidebarChannelId(channelId) === id;
  return tmp2;
}
