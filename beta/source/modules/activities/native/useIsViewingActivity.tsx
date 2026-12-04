// Module ID: 10089
// Function ID: 10090
// Name: useIsViewingActivity
// Dependencies: [6991, 10077, 5277, 10074, 504, 2]
// Exports: useIsViewingActivity

// Module 10089 (useIsViewingActivity)
import ChannelCallModalDefault from "ChannelCallModal" /* 10074 */;
import useIsActivityFocusedDefault from "useIsActivityFocused" /* 10077 */;
import ChannelRTCStore from "ChannelRTCStore" /* 6991 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/native/useIsViewingActivity.tsx");

export function useIsViewingActivity(channelId) {
  channelId = channelId.channelId;
  let tmp = useIsActivityFocusedDefault(channelId);
  const obj = channelId(5277);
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
