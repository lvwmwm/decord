// Module ID: 10607
// Function ID: 10608
// Name: ChannelVisibilityUtils
// Dependencies: [6953, 4947, 5077, 2]
// Exports: isChannelCurrentlyVisible

// Module 10607 (ChannelVisibilityUtils)
import ChannelSectionStore from "ChannelSectionStore" /* 6953 */;
import SelectedChannelStore from "SelectedChannelStore" /* 4947 */;
import SelectedGuildStore from "SelectedGuildStore" /* 5077 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/channel/ChannelVisibilityUtils.tsx");

export function isChannelCurrentlyVisible(id) {
  const channelId = SelectedChannelStore.getChannelId(SelectedGuildStore.getGuildId());
  const tmp2 = channelId === id || ChannelSectionStore.getCurrentSidebarChannelId(channelId) === id;
  return tmp2;
}
