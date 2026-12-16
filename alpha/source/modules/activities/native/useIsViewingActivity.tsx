// Module ID: 10031
// Function ID: 10032
// Name: useIsViewingActivity
// Dependencies: [5499, 10013, 5481, 10010, 504, 2]
// Exports: useIsViewingActivity

// Module 10031 (useIsViewingActivity)
import ChannelCallModalDefault from "ChannelCallModal" /* 10010 */;
import useIsActivityFocusedDefault from "useIsActivityFocused" /* 10013 */;
import ChannelRTCStore from "ChannelRTCStore" /* 5499 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/native/useIsViewingActivity.tsx");

export function useIsViewingActivity(channelId) {
  channelId = channelId.channelId;
  let tmp = useIsActivityFocusedDefault(channelId);
  const obj = channelId(5481);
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
