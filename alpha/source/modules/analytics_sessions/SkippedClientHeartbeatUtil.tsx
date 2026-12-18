// Module ID: 15450
// Function ID: 15451
// Name: SkippedClientHeartbeatUtil
// Dependencies: [1391, 15451, 2]
// Exports: shouldLogClientHeartbeatSkipped

// Module 15450 (SkippedClientHeartbeatUtil)
import sampleWithUserId from "sampleWithUserId" /* 15451 */;
import UserStore from "UserStore" /* 1391 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/analytics_sessions/SkippedClientHeartbeatUtil.tsx");

export function shouldLogClientHeartbeatSkipped() {
  const currentUser = UserStore.getCurrentUser();
  let tmp = null != currentUser;
  if (tmp) {
    let isStaffResult = currentUser.isStaff();
    if (!isStaffResult) {
      const obj2 = sampleWithUserId;
      isStaffResult = obj2.sampleWithUserId(currentUser.id, 0.02);
    }
    tmp = isStaffResult;
  }
  return tmp;
}
