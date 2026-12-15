// Module ID: 7984
// Function ID: 7985
// Name: isChangelogChannel
// Dependencies: [5093, 5146, 2]
// Exports: default

// Module 7984 (isChangelogChannel)
import ChangelogConstants from "ChangelogConstants" /* 5146 */;
import ChannelStore from "ChannelStore" /* 5093 */;
import size from "module_2" /* 2 */;

const SYSTEM_UPDATES_USER_ID = ChangelogConstants.SYSTEM_UPDATES_USER_ID;
const result = size.fileFinishedImporting("modules/changelog/utils/isChangelogChannel.tsx");

export default function isChangelogChannel(arg0) {
  const tmp = null != arg0 && arg0 === ChannelStore.getDMFromUserId(SYSTEM_UPDATES_USER_ID);
  return tmp;
};
