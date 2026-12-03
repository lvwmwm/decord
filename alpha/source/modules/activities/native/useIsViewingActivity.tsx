// Module ID: 9841
// Function ID: 9842
// Name: useIsViewingActivity
// Dependencies: [5348, 9823, 5330, 9820, 504, 2]
// Exports: useIsViewingActivity

// Module 9841 (useIsViewingActivity)
import ChannelCallModalDefault from "ChannelCallModal" /* 9820 */;
import useIsActivityFocusedDefault from "useIsActivityFocused" /* 9823 */;
import ChannelRTCStore from "ChannelRTCStore" /* 5348 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/native/useIsViewingActivity.tsx");

export function useIsViewingActivity(channelId) {
  channelId = channelId.channelId;
  let tmp = useIsActivityFocusedDefault(channelId);
  const obj = channelId(5330);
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
