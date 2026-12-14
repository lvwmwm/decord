// Module ID: 12180
// Function ID: 12181
// Name: getGroupDMRecipientLimit
// Dependencies: [1389, 12181, 1071, 12182, 2]
// Exports: default

// Module 12180 (getGroupDMRecipientLimit)
import GroupDMConstants from "GroupDMConstants" /* 12181 */;
import PremiumPerkGates from "PremiumPerkGates" /* 12182 */;
import UserStore from "UserStore" /* 1389 */;
import Constants from "Constants" /* 1071 */;
import size from "module_2" /* 2 */;

let closure_4;
let hasOwnProperty;
let closure_3 = GroupDMConstants.MAX_GROUP_DM_NITRO_PARTICIPANTS;
({ MAX_GROUP_DM_PARTICIPANTS: closure_4, MAX_GROUP_DM_STAFF_PARTICIPANTS: hasOwnProperty } = Constants);
const result = size.fileFinishedImporting("modules/group_dm/getGroupDMRecipientLimit.tsx");

export default function getGroupDMRecipientLimit() {
  let tmp4;
  const currentUser = UserStore.getCurrentUser();
  let isStaffResult;
  if (currentUser != null) {
    isStaffResult = currentUser.isStaff();
  }
  if (isStaffResult) {
    tmp4 = hasOwnProperty;
  } else {
    const obj2 = PremiumPerkGates;
    tmp4 = obj2.canUseIncreasedGroupDMSizeLimit(currentUser) ? closure_3 : React3;
  }
  return tmp4;
};
