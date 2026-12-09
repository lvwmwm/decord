// Module ID: 9879
// Function ID: 9880
// Name: useIsViewingActivity
// Dependencies: [5382, 9861, 5364, 9858, 504, 2]
// Exports: useIsViewingActivity

// Module 9879 (useIsViewingActivity)
import ChannelCallModalDefault from "ChannelCallModal" /* 9858 */;
import useIsActivityFocusedDefault from "useIsActivityFocused" /* 9861 */;
import ChannelRTCStore from "ChannelRTCStore" /* 5382 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/native/useIsViewingActivity.tsx");

export function useIsViewingActivity(channelId) {
  channelId = channelId.channelId;
  let tmp = useIsActivityFocusedDefault(channelId);
  const obj = channelId(5364);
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
