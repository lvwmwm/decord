// Module ID: 7974
// Function ID: 7975
// Name: isChangelogChannel
// Dependencies: [5087, 5140, 2]
// Exports: default

// Module 7974 (isChangelogChannel)
import ChangelogConstants from "ChangelogConstants" /* 5140 */;
import ChannelStore from "ChannelStore" /* 5087 */;
import size from "module_2" /* 2 */;

const SYSTEM_UPDATES_USER_ID = ChangelogConstants.SYSTEM_UPDATES_USER_ID;
const result = size.fileFinishedImporting("modules/changelog/utils/isChangelogChannel.tsx");

export default function isChangelogChannel(arg0) {
  const tmp = null != arg0 && arg0 === ChannelStore.getDMFromUserId(SYSTEM_UPDATES_USER_ID);
  return tmp;
};
