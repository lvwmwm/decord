// Module ID: 19900
// Function ID: 19901
// Name: StaffMemberPreloader
// Dependencies: [4915, 1388, 19901, 6992, 2]
// Exports: preloadStaffMembers

// Module 19900 (StaffMemberPreloader)
import GuildActionCreatorsDefault from "GuildActionCreators" /* 6992 */;
import StaffMemberConstants from "StaffMemberConstants" /* 19901 */;
import GuildStore from "GuildStore" /* 4915 */;
import UserStore from "UserStore" /* 1388 */;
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
