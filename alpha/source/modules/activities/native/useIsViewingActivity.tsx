// Module ID: 9876
// Function ID: 9877
// Name: useIsViewingActivity
// Dependencies: [5380, 9858, 5362, 9855, 504, 2]
// Exports: useIsViewingActivity

// Module 9876 (useIsViewingActivity)
import ChannelCallModalDefault from "ChannelCallModal" /* 9855 */;
import useIsActivityFocusedDefault from "useIsActivityFocused" /* 9858 */;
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
