// Module ID: 8086
// Function ID: 8087
// Name: isChangelogChannel
// Dependencies: [5179, 5230, 2]
// Exports: default

// Module 8086 (isChangelogChannel)
import ChangelogConstants from "ChangelogConstants" /* 5230 */;
import ChannelStore from "ChannelStore" /* 5179 */;
import size from "module_2" /* 2 */;

const SYSTEM_UPDATES_USER_ID = ChangelogConstants.SYSTEM_UPDATES_USER_ID;
const result = size.fileFinishedImporting("modules/changelog/utils/isChangelogChannel.tsx");

export default function isChangelogChannel(arg0) {
  const tmp = null != arg0 && arg0 === ChannelStore.getDMFromUserId(SYSTEM_UPDATES_USER_ID);
  return tmp;
};
