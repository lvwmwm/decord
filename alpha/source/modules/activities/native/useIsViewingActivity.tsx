// Module ID: 10057
// Function ID: 10058
// Name: useIsViewingActivity
// Dependencies: [5507, 10039, 5472, 10036, 504, 2]
// Exports: useIsViewingActivity

// Module 10057 (useIsViewingActivity)
import ChannelCallModalDefault from "ChannelCallModal" /* 10036 */;
import useIsActivityFocusedDefault from "useIsActivityFocused" /* 10039 */;
import ChannelRTCStore from "ChannelRTCStore" /* 5507 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/native/useIsViewingActivity.tsx");

export function useIsViewingActivity(channelId) {
  channelId = channelId.channelId;
  let tmp = useIsActivityFocusedDefault(channelId);
  const obj = channelId(5472);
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
