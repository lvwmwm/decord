// Module ID: 10143
// Function ID: 10144
// Name: useIsViewingActivity
// Dependencies: [5576, 10125, 5541, 10122, 504, 2]
// Exports: useIsViewingActivity

// Module 10143 (useIsViewingActivity)
import ChannelCallModalDefault from "ChannelCallModal" /* 10122 */;
import useIsActivityFocusedDefault from "useIsActivityFocused" /* 10125 */;
import ChannelRTCStore from "ChannelRTCStore" /* 5576 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/native/useIsViewingActivity.tsx");

export function useIsViewingActivity(channelId) {
  channelId = channelId.channelId;
  let tmp = useIsActivityFocusedDefault(channelId);
  const obj = channelId(5541);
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
