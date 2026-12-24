// Module ID: 11371
// Function ID: 11372
// Name: ChannelVisibilityUtils
// Dependencies: [8480, 5302, 5767, 2]
// Exports: isChannelCurrentlyVisible

// Module 11371 (ChannelVisibilityUtils)
import ChannelSectionStore from "ChannelSectionStore" /* 8480 */;
import SelectedChannelStore from "SelectedChannelStore" /* 5302 */;
import SelectedGuildStore from "SelectedGuildStore" /* 5767 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/channel/ChannelVisibilityUtils.tsx");

export function isChannelCurrentlyVisible(id) {
  const channelId = SelectedChannelStore.getChannelId(SelectedGuildStore.getGuildId());
  const tmp2 = channelId === id || ChannelSectionStore.getCurrentSidebarChannelId(channelId) === id;
  return tmp2;
}
