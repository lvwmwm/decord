// Module ID: 20719
// Function ID: 20720
// Name: StaffMemberPreloader
// Dependencies: [5179, 1391, 20720, 6720, 2]
// Exports: preloadStaffMembers

// Module 20719 (StaffMemberPreloader)
import GuildActionCreatorsDefault from "GuildActionCreators" /* 6720 */;
import StaffMemberConstants from "StaffMemberConstants" /* 20720 */;
import GuildStore from "GuildStore" /* 5179 */;
import UserStore from "UserStore" /* 1391 */;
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
