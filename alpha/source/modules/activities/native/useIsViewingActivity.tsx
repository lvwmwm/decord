// Module ID: 10029
// Function ID: 10030
// Name: useIsViewingActivity
// Dependencies: [5479, 10011, 5444, 10008, 504, 2]
// Exports: useIsViewingActivity

// Module 10029 (useIsViewingActivity)
import ChannelCallModalDefault from "ChannelCallModal" /* 10008 */;
import useIsActivityFocusedDefault from "useIsActivityFocused" /* 10011 */;
import ChannelRTCStore from "ChannelRTCStore" /* 5479 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/native/useIsViewingActivity.tsx");

export function useIsViewingActivity(channelId) {
  channelId = channelId.channelId;
  let tmp = useIsActivityFocusedDefault(channelId);
  const obj = channelId(5444);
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
