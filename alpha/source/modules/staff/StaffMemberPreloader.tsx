// Module ID: 20685
// Function ID: 20686
// Name: StaffMemberPreloader
// Dependencies: [5174, 1390, 20686, 6705, 2]
// Exports: preloadStaffMembers

// Module 20685 (StaffMemberPreloader)
import GuildActionCreatorsDefault from "GuildActionCreators" /* 6705 */;
import StaffMemberConstants from "StaffMemberConstants" /* 20686 */;
import GuildStore from "GuildStore" /* 5174 */;
import UserStore from "UserStore" /* 1390 */;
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
