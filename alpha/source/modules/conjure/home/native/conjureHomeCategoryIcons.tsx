// Module ID: 19843
// Function ID: 19844
// Name: conjureHomeCategoryIcons
// Dependencies: [8101, 6996, 19844, 9787, 11336, 12611, 2]

// Module 19843 (conjureHomeCategoryIcons)
import AppsIcon from "AppsIcon" /* 6996 */;
import GameControllerIcon from "GameControllerIcon" /* 8101 */;
import ScreenIcon from "ScreenIcon" /* 9787 */;
import ShieldIcon from "ShieldIcon" /* 11336 */;
import RobotIcon from "RobotIcon" /* 12611 */;
import WidgetsIcon from "WidgetsIcon" /* 19844 */;
import size from "module_2" /* 2 */;

const obj = { games: GameControllerIcon.GameControllerIcon, apps: AppsIcon.AppsIcon, profile_widget: WidgetsIcon.WidgetsIcon, overlay_widget: ScreenIcon.ScreenIcon, automod: ShieldIcon.ShieldIcon, chat_bot: RobotIcon.RobotIcon };
const result = size.fileFinishedImporting("modules/conjure/home/native/conjureHomeCategoryIcons.tsx");

export default obj;
