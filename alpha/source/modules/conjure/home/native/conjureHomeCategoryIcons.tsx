// Module ID: 19706
// Function ID: 19707
// Name: conjureHomeCategoryIcons
// Dependencies: [7998, 6898, 19707, 9667, 11216, 12487, 2]

// Module 19706 (conjureHomeCategoryIcons)
import AppsIcon from "AppsIcon" /* 6898 */;
import GameControllerIcon from "GameControllerIcon" /* 7998 */;
import ScreenIcon from "ScreenIcon" /* 9667 */;
import ShieldIcon from "ShieldIcon" /* 11216 */;
import RobotIcon from "RobotIcon" /* 12487 */;
import WidgetsIcon from "WidgetsIcon" /* 19707 */;
import size from "module_2" /* 2 */;

const obj = { games: GameControllerIcon.GameControllerIcon, apps: AppsIcon.AppsIcon, profile_widget: WidgetsIcon.WidgetsIcon, overlay_widget: ScreenIcon.ScreenIcon, automod: ShieldIcon.ShieldIcon, chat_bot: RobotIcon.RobotIcon };
const result = size.fileFinishedImporting("modules/conjure/home/native/conjureHomeCategoryIcons.tsx");

export default obj;
