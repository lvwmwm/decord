// Module ID: 15026
// Function ID: 15027
// Name: UserProfileAddableWidgetCategories
// Dependencies: [6175, 2]
// Exports: partitionAddableWidgets

// Module 15026 (UserProfileAddableWidgetCategories)
import UserProfileApplicationWidgetTypes from "UserProfileApplicationWidgetTypes" /* 6175 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/user_profile/UserProfileAddableWidgetCategories.tsx");

export function partitionAddableWidgets(arg0) {
  const applicationWidgets = [];
  const interestsWidgets = [];
  const iter = arg0[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    let tmp2 = nextResult;
    if (nextResult instanceof UserProfileApplicationWidgetTypes.ApplicationWidget) {
      let arr = applicationWidgets.push(tmp2);
    } else {
      let arr2 = interestsWidgets.push(tmp2);
    }
    continue;
  }
  return { applicationWidgets, interestsWidgets };
}
