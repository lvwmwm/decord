// Module ID: 20765
// Function ID: 20766
// Name: StaffMemberPreloader
// Dependencies: [5191, 1391, 20766, 6730, 2]
// Exports: preloadStaffMembers

// Module 20765 (StaffMemberPreloader)
import GuildActionCreatorsDefault from "GuildActionCreators" /* 6730 */;
import StaffMemberConstants from "StaffMemberConstants" /* 20766 */;
import GuildStore from "GuildStore" /* 5191 */;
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
