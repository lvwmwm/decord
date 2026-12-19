// Module ID: 8058
// Function ID: 8059
// Name: isChangelogChannel
// Dependencies: [5151, 5202, 2]
// Exports: default

// Module 8058 (isChangelogChannel)
import ChangelogConstants from "ChangelogConstants" /* 5202 */;
import ChannelStore from "ChannelStore" /* 5151 */;
import size from "module_2" /* 2 */;

const SYSTEM_UPDATES_USER_ID = ChangelogConstants.SYSTEM_UPDATES_USER_ID;
const result = size.fileFinishedImporting("modules/changelog/utils/isChangelogChannel.tsx");

export default function isChangelogChannel(arg0) {
  const tmp = null != arg0 && arg0 === ChannelStore.getDMFromUserId(SYSTEM_UPDATES_USER_ID);
  return tmp;
};
