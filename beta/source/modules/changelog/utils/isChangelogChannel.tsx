// Module ID: 7922
// Function ID: 7923
// Name: isChangelogChannel
// Dependencies: [5037, 5090, 2]
// Exports: default

// Module 7922 (isChangelogChannel)
import ChangelogConstants from "ChangelogConstants" /* 5090 */;
import ChannelStore from "ChannelStore" /* 5037 */;
import size from "module_2" /* 2 */;

const SYSTEM_UPDATES_USER_ID = ChangelogConstants.SYSTEM_UPDATES_USER_ID;
const result = size.fileFinishedImporting("modules/changelog/utils/isChangelogChannel.tsx");

export default function isChangelogChannel(arg0) {
  const tmp = null != arg0 && arg0 === ChannelStore.getDMFromUserId(SYSTEM_UPDATES_USER_ID);
  return tmp;
};
