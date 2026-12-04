// Module ID: 10748
// Function ID: 10749
// Name: ChannelVisibilityUtils
// Dependencies: [8268, 5121, 5251, 2]
// Exports: isChannelCurrentlyVisible

// Module 10748 (ChannelVisibilityUtils)
import ChannelSectionStore from "ChannelSectionStore" /* 8268 */;
import SelectedChannelStore from "SelectedChannelStore" /* 5121 */;
import SelectedGuildStore from "SelectedGuildStore" /* 5251 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/channel/ChannelVisibilityUtils.tsx");

export function isChannelCurrentlyVisible(id) {
  const channelId = SelectedChannelStore.getChannelId(SelectedGuildStore.getGuildId());
  const tmp2 = channelId === id || ChannelSectionStore.getCurrentSidebarChannelId(channelId) === id;
  return tmp2;
}
