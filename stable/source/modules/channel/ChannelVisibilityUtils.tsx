// Module ID: 10837
// Function ID: 10838
// Name: ChannelVisibilityUtils
// Dependencies: [8241, 5091, 5221, 2]
// Exports: isChannelCurrentlyVisible

// Module 10837 (ChannelVisibilityUtils)
import ChannelSectionStore from "ChannelSectionStore" /* 8241 */;
import SelectedChannelStore from "SelectedChannelStore" /* 5091 */;
import SelectedGuildStore from "SelectedGuildStore" /* 5221 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/channel/ChannelVisibilityUtils.tsx");

export function isChannelCurrentlyVisible(id) {
  const channelId = SelectedChannelStore.getChannelId(SelectedGuildStore.getGuildId());
  const tmp2 = channelId === id || ChannelSectionStore.getCurrentSidebarChannelId(channelId) === id;
  return tmp2;
}
