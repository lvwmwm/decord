// Module ID: 8156
// Function ID: 8157
// Name: isChangelogChannel
// Dependencies: [5248, 5299, 2]
// Exports: default

// Module 8156 (isChangelogChannel)
import ChangelogConstants from "ChangelogConstants" /* 5299 */;
import ChannelStore from "ChannelStore" /* 5248 */;
import size from "module_2" /* 2 */;

const SYSTEM_UPDATES_USER_ID = ChangelogConstants.SYSTEM_UPDATES_USER_ID;
const result = size.fileFinishedImporting("modules/changelog/utils/isChangelogChannel.tsx");

export default function isChangelogChannel(arg0) {
  const tmp = null != arg0 && arg0 === ChannelStore.getDMFromUserId(SYSTEM_UPDATES_USER_ID);
  return tmp;
};
