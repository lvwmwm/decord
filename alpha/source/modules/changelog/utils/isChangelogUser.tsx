// Module ID: 5119
// Function ID: 5120
// Name: isChangelogUser
// Dependencies: [5120, 2]
// Exports: default

// Module 5119 (isChangelogUser)
import ChangelogConstants from "ChangelogConstants" /* 5120 */;
import size from "module_2" /* 2 */;

const SYSTEM_UPDATES_USER_ID = ChangelogConstants.SYSTEM_UPDATES_USER_ID;
const result = size.fileFinishedImporting("modules/changelog/utils/isChangelogUser.tsx");

export default function isChangelogUser(arg0) {
  return null != arg0 && arg0 === SYSTEM_UPDATES_USER_ID;
};
