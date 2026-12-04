// Module ID: 9904
// Function ID: 9905
// Name: useIsViewingActivity
// Dependencies: [5412, 9886, 5394, 9883, 504, 2]
// Exports: useIsViewingActivity

// Module 9904 (useIsViewingActivity)
import ChannelCallModalDefault from "ChannelCallModal" /* 9883 */;
import useIsActivityFocusedDefault from "useIsActivityFocused" /* 9886 */;
import ChannelRTCStore from "ChannelRTCStore" /* 5412 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/native/useIsViewingActivity.tsx");

export function useIsViewingActivity(channelId) {
  channelId = channelId.channelId;
  let tmp = useIsActivityFocusedDefault(channelId);
  const obj = channelId(5394);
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
