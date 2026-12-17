// Module ID: 10041
// Function ID: 10042
// Name: useIsViewingActivity
// Dependencies: [5505, 10023, 5487, 10020, 504, 2]
// Exports: useIsViewingActivity

// Module 10041 (useIsViewingActivity)
import ChannelCallModalDefault from "ChannelCallModal" /* 10020 */;
import useIsActivityFocusedDefault from "useIsActivityFocused" /* 10023 */;
import ChannelRTCStore from "ChannelRTCStore" /* 5505 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/native/useIsViewingActivity.tsx");

export function useIsViewingActivity(channelId) {
  channelId = channelId.channelId;
  let tmp = useIsActivityFocusedDefault(channelId);
  const obj = channelId(5487);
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
