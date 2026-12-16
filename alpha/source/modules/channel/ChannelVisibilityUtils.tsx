// Module ID: 11008
// Function ID: 11009
// Name: ChannelVisibilityUtils
// Dependencies: [8381, 5214, 5342, 2]
// Exports: isChannelCurrentlyVisible

// Module 11008 (ChannelVisibilityUtils)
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
