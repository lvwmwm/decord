// Module ID: 10031
// Function ID: 10032
// Name: useIsViewingActivity
// Dependencies: [6934, 10019, 5220, 10016, 504, 2]
// Exports: useIsViewingActivity

// Module 10031 (useIsViewingActivity)
import ChannelCallModalDefault from "ChannelCallModal" /* 10016 */;
import useIsActivityFocusedDefault from "useIsActivityFocused" /* 10019 */;
import ChannelRTCStore from "ChannelRTCStore" /* 6934 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/native/useIsViewingActivity.tsx");

export function useIsViewingActivity(channelId) {
  channelId = channelId.channelId;
  let tmp = useIsActivityFocusedDefault(channelId);
  const obj = channelId(5220);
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
