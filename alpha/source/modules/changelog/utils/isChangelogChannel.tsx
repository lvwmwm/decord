// Module ID: 7949
// Function ID: 7950
// Name: isChangelogChannel
// Dependencies: [5067, 5120, 2]
// Exports: default

// Module 7949 (isChangelogChannel)
import ChangelogConstants from "ChangelogConstants" /* 5120 */;
import ChannelStore from "ChannelStore" /* 5067 */;
import size from "module_2" /* 2 */;

const SYSTEM_UPDATES_USER_ID = ChangelogConstants.SYSTEM_UPDATES_USER_ID;
const result = size.fileFinishedImporting("modules/changelog/utils/isChangelogChannel.tsx");

export default function isChangelogChannel(arg0) {
  const tmp = null != arg0 && arg0 === ChannelStore.getDMFromUserId(SYSTEM_UPDATES_USER_ID);
  return tmp;
};
