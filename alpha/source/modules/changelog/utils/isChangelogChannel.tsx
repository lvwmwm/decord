// Module ID: 7938
// Function ID: 7939
// Name: isChangelogChannel
// Dependencies: [5053, 5106, 2]
// Exports: default

// Module 7938 (isChangelogChannel)
import ChangelogConstants from "ChangelogConstants" /* 5106 */;
import ChannelStore from "ChannelStore" /* 5053 */;
import size from "module_2" /* 2 */;

const SYSTEM_UPDATES_USER_ID = ChangelogConstants.SYSTEM_UPDATES_USER_ID;
const result = size.fileFinishedImporting("modules/changelog/utils/isChangelogChannel.tsx");

export default function isChangelogChannel(arg0) {
  const tmp = null != arg0 && arg0 === ChannelStore.getDMFromUserId(SYSTEM_UPDATES_USER_ID);
  return tmp;
};
