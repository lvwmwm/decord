// Module ID: 20330
// Function ID: 20331
// Name: StaffMemberPreloader
// Dependencies: [5057, 1389, 20331, 6580, 2]
// Exports: preloadStaffMembers

// Module 20330 (StaffMemberPreloader)
import GuildActionCreatorsDefault from "GuildActionCreators" /* 6580 */;
import StaffMemberConstants from "StaffMemberConstants" /* 20331 */;
import GuildStore from "GuildStore" /* 5057 */;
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
