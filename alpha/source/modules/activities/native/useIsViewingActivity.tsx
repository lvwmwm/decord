// Module ID: 10145
// Function ID: 10146
// Name: useIsViewingActivity
// Dependencies: [5578, 10127, 5543, 10124, 504, 2]
// Exports: useIsViewingActivity

// Module 10145 (useIsViewingActivity)
import ChannelCallModalDefault from "ChannelCallModal" /* 10124 */;
import useIsActivityFocusedDefault from "useIsActivityFocused" /* 10127 */;
import ChannelRTCStore from "ChannelRTCStore" /* 5578 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/native/useIsViewingActivity.tsx");

export function useIsViewingActivity(channelId) {
  channelId = channelId.channelId;
  let tmp = useIsActivityFocusedDefault(channelId);
  const obj = channelId(5543);
  const isModalOpen = obj.useIsModalOpen(ChannelCallModalDefault);
  const items = [ChannelRTCStore];
  const items1 = [channelId];
  const obj2 = channelId(504);
  const stateFromStores = obj2.useStateFromStores(items, () => ChannelRTCStore.getChatOpen(channelId), items1);
  if (tmp) {
    tmp = isModalOpen;
  }
  if (tmp) {
    tmp = !stateFromStores;
  }
  return tmp;
}
