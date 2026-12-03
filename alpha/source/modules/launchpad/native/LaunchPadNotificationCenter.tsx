// Module ID: 19937
// Function ID: 19938
// Name: LaunchPadNotificationCenter
// Dependencies: [19, 21, 5154, 18817, 2]

// Module 19937 (LaunchPadNotificationCenter)
import Fragment from "Fragment" /* 21 */;
import NotificationsDefault from "Notifications" /* 18817 */;
import react from "react" /* 19 */;
import createStyles from "createStyles" /* 5154 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let closure_3 = createStyles.createStyles({ wrapper: { height: "100%" } });
const memoResult = react.memo(function NotificationsContent() {
  return jsx(NotificationsDefault, { style: closure_3().wrapper, nestedInLaunchPad: true });
});
const result = size.fileFinishedImporting("modules/launchpad/native/LaunchPadNotificationCenter.tsx");

export default memoResult;
