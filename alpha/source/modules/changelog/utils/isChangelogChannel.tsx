// Module ID: 6984
// Function ID: 6985
// Name: isChangelogChannel
// Dependencies: [4893, 4946, 2]
// Exports: default

// Module 6984 (isChangelogChannel)
import ChangelogConstants from "ChangelogConstants" /* 4946 */;
import ChannelStore from "ChannelStore" /* 4893 */;
import size from "module_2" /* 2 */;

const SYSTEM_UPDATES_USER_ID = ChangelogConstants.SYSTEM_UPDATES_USER_ID;
const result = size.fileFinishedImporting("modules/changelog/utils/isChangelogChannel.tsx");

export default function isChangelogChannel(arg0) {
  const tmp = null != arg0 && arg0 === ChannelStore.getDMFromUserId(SYSTEM_UPDATES_USER_ID);
  return tmp;
};
