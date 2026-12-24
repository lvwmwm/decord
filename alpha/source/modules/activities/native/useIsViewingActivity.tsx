// Module ID: 10148
// Function ID: 10149
// Name: useIsViewingActivity
// Dependencies: [5578, 10130, 5543, 10127, 504, 2]
// Exports: useIsViewingActivity

// Module 10148 (useIsViewingActivity)
import ChannelCallModalDefault from "ChannelCallModal" /* 10127 */;
import useIsActivityFocusedDefault from "useIsActivityFocused" /* 10130 */;
import ChannelRTCStore from "ChannelRTCStore" /* 5578 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/native/useIsViewingActivity.tsx");

export function useIsViewingActivity(channelId) {
  channelId = channelId.channelId;
  let tmp = useIsActivityFocusedDefault(channelId);
  const obj = channelId(5543);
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
