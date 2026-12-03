// Module ID: 20448
// Function ID: 20449
// Name: StaffMemberPreloader
// Dependencies: [5025, 1388, 20449, 6541, 2]
// Exports: preloadStaffMembers

// Module 20448 (StaffMemberPreloader)
import GuildActionCreatorsDefault from "GuildActionCreators" /* 6541 */;
import StaffMemberConstants from "StaffMemberConstants" /* 20449 */;
import GuildStore from "GuildStore" /* 5025 */;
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
