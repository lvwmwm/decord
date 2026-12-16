// Module ID: 8056
// Function ID: 8057
// Name: isChangelogChannel
// Dependencies: [5162, 5213, 2]
// Exports: default

// Module 8056 (isChangelogChannel)
import ChangelogConstants from "ChangelogConstants" /* 5213 */;
import ChannelStore from "ChannelStore" /* 5162 */;
import size from "module_2" /* 2 */;

const SYSTEM_UPDATES_USER_ID = ChangelogConstants.SYSTEM_UPDATES_USER_ID;
const result = size.fileFinishedImporting("modules/changelog/utils/isChangelogChannel.tsx");

export default function isChangelogChannel(arg0) {
  const tmp = null != arg0 && arg0 === ChannelStore.getDMFromUserId(SYSTEM_UPDATES_USER_ID);
  return tmp;
};
