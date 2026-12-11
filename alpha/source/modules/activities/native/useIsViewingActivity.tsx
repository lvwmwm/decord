// Module ID: 9934
// Function ID: 9935
// Name: useIsViewingActivity
// Dependencies: [5431, 9916, 5413, 9913, 504, 2]
// Exports: useIsViewingActivity

// Module 9934 (useIsViewingActivity)
import ChannelCallModalDefault from "ChannelCallModal" /* 9913 */;
import useIsActivityFocusedDefault from "useIsActivityFocused" /* 9916 */;
import ChannelRTCStore from "ChannelRTCStore" /* 5431 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/native/useIsViewingActivity.tsx");

export function useIsViewingActivity(channelId) {
  channelId = channelId.channelId;
  let tmp = useIsActivityFocusedDefault(channelId);
  const obj = channelId(5413);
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
