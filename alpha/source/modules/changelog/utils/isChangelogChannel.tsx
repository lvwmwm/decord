// Module ID: 7924
// Function ID: 7925
// Name: isChangelogChannel
// Dependencies: [5038, 5091, 2]
// Exports: default

// Module 7924 (isChangelogChannel)
import ChangelogConstants from "ChangelogConstants" /* 5091 */;
import ChannelStore from "ChannelStore" /* 5038 */;
import size from "module_2" /* 2 */;

const SYSTEM_UPDATES_USER_ID = ChangelogConstants.SYSTEM_UPDATES_USER_ID;
const result = size.fileFinishedImporting("modules/changelog/utils/isChangelogChannel.tsx");

export default function isChangelogChannel(arg0) {
  const tmp = null != arg0 && arg0 === ChannelStore.getDMFromUserId(SYSTEM_UPDATES_USER_ID);
  return tmp;
};
