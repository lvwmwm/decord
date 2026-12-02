// Module ID: 19958
// Function ID: 19959
// Name: StaffMemberPreloader
// Dependencies: [4972, 1388, 19959, 7049, 2]
// Exports: preloadStaffMembers

// Module 19958 (StaffMemberPreloader)
import GuildActionCreatorsDefault from "GuildActionCreators" /* 7049 */;
import StaffMemberConstants from "StaffMemberConstants" /* 19959 */;
import GuildStore from "GuildStore" /* 4972 */;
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
