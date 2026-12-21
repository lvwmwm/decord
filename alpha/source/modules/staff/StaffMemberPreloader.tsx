// Module ID: 20729
// Function ID: 20730
// Name: StaffMemberPreloader
// Dependencies: [5163, 1391, 20730, 6702, 2]
// Exports: preloadStaffMembers

// Module 20729 (StaffMemberPreloader)
import GuildActionCreatorsDefault from "GuildActionCreators" /* 6702 */;
import StaffMemberConstants from "StaffMemberConstants" /* 20730 */;
import GuildStore from "GuildStore" /* 5163 */;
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
