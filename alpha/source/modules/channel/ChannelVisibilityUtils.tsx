// Module ID: 10863
// Function ID: 10864
// Name: ChannelVisibilityUtils
// Dependencies: [8262, 5107, 5236, 2]
// Exports: isChannelCurrentlyVisible

// Module 10863 (ChannelVisibilityUtils)
import ChannelSectionStore from "ChannelSectionStore" /* 8262 */;
import SelectedChannelStore from "SelectedChannelStore" /* 5107 */;
import SelectedGuildStore from "SelectedGuildStore" /* 5236 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/channel/ChannelVisibilityUtils.tsx");

export function isChannelCurrentlyVisible(id) {
  const channelId = SelectedChannelStore.getChannelId(SelectedGuildStore.getGuildId());
  const tmp2 = channelId === id || ChannelSectionStore.getCurrentSidebarChannelId(channelId) === id;
  return tmp2;
}
