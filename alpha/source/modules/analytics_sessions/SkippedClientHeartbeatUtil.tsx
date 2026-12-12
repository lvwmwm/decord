// Module ID: 15290
// Function ID: 15291
// Name: SkippedClientHeartbeatUtil
// Dependencies: [1389, 15291, 2]
// Exports: shouldLogClientHeartbeatSkipped

// Module 15290 (SkippedClientHeartbeatUtil)
import sampleWithUserId from "sampleWithUserId" /* 15291 */;
import UserStore from "UserStore" /* 1389 */;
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
