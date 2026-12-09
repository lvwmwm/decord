// Module ID: 20413
// Function ID: 20414
// Name: StaffMemberPreloader
// Dependencies: [5075, 1389, 20414, 6597, 2]
// Exports: preloadStaffMembers

// Module 20413 (StaffMemberPreloader)
import GuildActionCreatorsDefault from "GuildActionCreators" /* 6597 */;
import StaffMemberConstants from "StaffMemberConstants" /* 20414 */;
import GuildStore from "GuildStore" /* 5075 */;
import UserStore from "UserStore" /* 1389 */;
import size from "module_2" /* 2 */;

const PRELOAD_SERVER_ID = StaffMemberConstants.PRELOAD_SERVER_ID;
const result = size.fileFinishedImporting("modules/staff/StaffMemberPreloader.tsx");

export function preloadStaffMembers() {
  const currentUser = UserStore.getCurrentUser();
  let isStaffResult;
  if (currentUser != null) {
    isStaffResult = currentUser.isStaff();
  }
  if (isStaffResult) {
    isStaffResult = null != GuildStore.getGuild(PRELOAD_SERVER_ID);
  }
  if (isStaffResult) {
    const obj2 = GuildActionCreatorsDefault;
    const members = obj2.requestMembers(PRELOAD_SERVER_ID, "", 0, false);
  }
}
