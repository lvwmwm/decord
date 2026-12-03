// Module ID: 10681
// Function ID: 10682
// Name: ChannelVisibilityUtils
// Dependencies: [8203, 5057, 5187, 2]
// Exports: isChannelCurrentlyVisible

// Module 10681 (ChannelVisibilityUtils)
import ChannelSectionStore from "ChannelSectionStore" /* 8203 */;
import SelectedChannelStore from "SelectedChannelStore" /* 5057 */;
import SelectedGuildStore from "SelectedGuildStore" /* 5187 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/channel/ChannelVisibilityUtils.tsx");

export function isChannelCurrentlyVisible(id) {
  const channelId = SelectedChannelStore.getChannelId(SelectedGuildStore.getGuildId());
  const tmp2 = channelId === id || ChannelSectionStore.getCurrentSidebarChannelId(channelId) === id;
  return tmp2;
}
