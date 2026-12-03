// Module ID: 7884
// Function ID: 7885
// Name: isChangelogChannel
// Dependencies: [5003, 5056, 2]
// Exports: default

// Module 7884 (isChangelogChannel)
import ChangelogConstants from "ChangelogConstants" /* 5056 */;
import ChannelStore from "ChannelStore" /* 5003 */;
import size from "module_2" /* 2 */;

const SYSTEM_UPDATES_USER_ID = ChangelogConstants.SYSTEM_UPDATES_USER_ID;
const result = size.fileFinishedImporting("modules/changelog/utils/isChangelogChannel.tsx");

export default function isChangelogChannel(arg0) {
  const tmp = null != arg0 && arg0 === ChannelStore.getDMFromUserId(SYSTEM_UPDATES_USER_ID);
  return tmp;
};
