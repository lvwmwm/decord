// Module ID: 8072
// Function ID: 8073
// Name: isChangelogChannel
// Dependencies: [5167, 5218, 2]
// Exports: default

// Module 8072 (isChangelogChannel)
import ChangelogConstants from "ChangelogConstants" /* 5218 */;
import ChannelStore from "ChannelStore" /* 5167 */;
import size from "module_2" /* 2 */;

const SYSTEM_UPDATES_USER_ID = ChangelogConstants.SYSTEM_UPDATES_USER_ID;
const result = size.fileFinishedImporting("modules/changelog/utils/isChangelogChannel.tsx");

export default function isChangelogChannel(arg0) {
  const tmp = null != arg0 && arg0 === ChannelStore.getDMFromUserId(SYSTEM_UPDATES_USER_ID);
  return tmp;
};
