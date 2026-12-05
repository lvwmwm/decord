// Module ID: 7919
// Function ID: 7920
// Name: isChangelogChannel
// Dependencies: [5035, 5088, 2]
// Exports: default

// Module 7919 (isChangelogChannel)
import ChangelogConstants from "ChangelogConstants" /* 5088 */;
import ChannelStore from "ChannelStore" /* 5035 */;
import size from "module_2" /* 2 */;

const SYSTEM_UPDATES_USER_ID = ChangelogConstants.SYSTEM_UPDATES_USER_ID;
const result = size.fileFinishedImporting("modules/changelog/utils/isChangelogChannel.tsx");

export default function isChangelogChannel(arg0) {
  const tmp = null != arg0 && arg0 === ChannelStore.getDMFromUserId(SYSTEM_UPDATES_USER_ID);
  return tmp;
};
