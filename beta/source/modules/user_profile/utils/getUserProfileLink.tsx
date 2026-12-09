// Module ID: 15659
// Function ID: 15660
// Name: getUserProfileLink
// Dependencies: [1071, 2]
// Exports: default

// Module 15659 (getUserProfileLink)
import Constants from "Constants" /* 1071 */;
import size from "module_2" /* 2 */;

const Routes = Constants.Routes;
const result = size.fileFinishedImporting("modules/user_profile/utils/getUserProfileLink.tsx");

export default function getUserProfileLink(arg0) {
  return "" + location.protocol + "//" + location.host + Routes.USERS(arg0);
};
