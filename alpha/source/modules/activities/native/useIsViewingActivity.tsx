// Module ID: 9877
// Function ID: 9878
// Name: useIsViewingActivity
// Dependencies: [5380, 9859, 5362, 9856, 504, 2]
// Exports: useIsViewingActivity

// Module 9877 (useIsViewingActivity)
import ChannelCallModalDefault from "ChannelCallModal" /* 9856 */;
import useIsActivityFocusedDefault from "useIsActivityFocused" /* 9859 */;
import ChannelRTCStore from "ChannelRTCStore" /* 5380 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/native/useIsViewingActivity.tsx");

export function useIsViewingActivity(channelId) {
  channelId = channelId.channelId;
  let tmp = useIsActivityFocusedDefault(channelId);
  const obj = channelId(5362);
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
