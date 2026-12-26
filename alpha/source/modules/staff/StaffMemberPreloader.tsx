// Module ID: 20868
// Function ID: 20869
// Name: StaffMemberPreloader
// Dependencies: [5262, 1392, 20869, 6800, 2]
// Exports: preloadStaffMembers

// Module 20868 (StaffMemberPreloader)
import GuildActionCreatorsDefault from "GuildActionCreators" /* 6800 */;
import StaffMemberConstants from "StaffMemberConstants" /* 20869 */;
import GuildStore from "GuildStore" /* 5262 */;
import UserStore from "UserStore" /* 1392 */;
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
