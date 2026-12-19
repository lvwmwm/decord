// Module ID: 11209
// Function ID: 11210
// Name: ChannelVisibilityUtils
// Dependencies: [8378, 5203, 5669, 2]
// Exports: isChannelCurrentlyVisible

// Module 11209 (ChannelVisibilityUtils)
import ChannelSectionStore from "ChannelSectionStore" /* 8378 */;
import SelectedChannelStore from "SelectedChannelStore" /* 5203 */;
import SelectedGuildStore from "SelectedGuildStore" /* 5669 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/channel/ChannelVisibilityUtils.tsx");

export function isChannelCurrentlyVisible(id) {
  const channelId = SelectedChannelStore.getChannelId(SelectedGuildStore.getGuildId());
  const tmp2 = channelId === id || ChannelSectionStore.getCurrentSidebarChannelId(channelId) === id;
  return tmp2;
}
