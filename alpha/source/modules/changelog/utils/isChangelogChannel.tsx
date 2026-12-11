// Module ID: 7979
// Function ID: 7980
// Name: isChangelogChannel
// Dependencies: [5091, 5144, 2]
// Exports: default

// Module 7979 (isChangelogChannel)
import ChangelogConstants from "ChangelogConstants" /* 5144 */;
import ChannelStore from "ChannelStore" /* 5091 */;
import size from "module_2" /* 2 */;

const SYSTEM_UPDATES_USER_ID = ChangelogConstants.SYSTEM_UPDATES_USER_ID;
const result = size.fileFinishedImporting("modules/changelog/utils/isChangelogChannel.tsx");

export default function isChangelogChannel(arg0) {
  const tmp = null != arg0 && arg0 === ChannelStore.getDMFromUserId(SYSTEM_UPDATES_USER_ID);
  return tmp;
};
