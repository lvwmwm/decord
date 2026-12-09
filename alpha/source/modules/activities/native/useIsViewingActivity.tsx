// Module ID: 9899
// Function ID: 9900
// Name: useIsViewingActivity
// Dependencies: [5397, 9881, 5379, 9878, 504, 2]
// Exports: useIsViewingActivity

// Module 9899 (useIsViewingActivity)
import ChannelCallModalDefault from "ChannelCallModal" /* 9878 */;
import useIsActivityFocusedDefault from "useIsActivityFocused" /* 9881 */;
import ChannelRTCStore from "ChannelRTCStore" /* 5397 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/native/useIsViewingActivity.tsx");

export function useIsViewingActivity(channelId) {
  channelId = channelId.channelId;
  let tmp = useIsActivityFocusedDefault(channelId);
  const obj = channelId(5379);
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
