// Module ID: 5212
// Function ID: 5213
// Name: isChangelogUser
// Dependencies: [5213, 2]
// Exports: default

// Module 5212 (isChangelogUser)
import ChangelogConstants from "ChangelogConstants" /* 5213 */;
import size from "module_2" /* 2 */;

const SYSTEM_UPDATES_USER_ID = ChangelogConstants.SYSTEM_UPDATES_USER_ID;
const result = size.fileFinishedImporting("modules/changelog/utils/isChangelogUser.tsx");

export default function isChangelogUser(arg0) {
  return null != arg0 && arg0 === SYSTEM_UPDATES_USER_ID;
};
