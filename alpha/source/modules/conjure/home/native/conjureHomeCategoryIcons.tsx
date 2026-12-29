// Module ID: 19879
// Function ID: 19880
// Name: conjureHomeCategoryIcons
// Dependencies: [8101, 6997, 19880, 9787, 11335, 12687, 2]

// Module 19879 (conjureHomeCategoryIcons)
import AppsIcon from "AppsIcon" /* 6997 */;
import GameControllerIcon from "GameControllerIcon" /* 8101 */;
import ScreenIcon from "ScreenIcon" /* 9787 */;
import ShieldIcon from "ShieldIcon" /* 11335 */;
import RobotIcon from "RobotIcon" /* 12687 */;
import WidgetsIcon from "WidgetsIcon" /* 19880 */;
import size from "module_2" /* 2 */;

const obj = { games: GameControllerIcon.GameControllerIcon, apps: AppsIcon.AppsIcon, profile_widget: WidgetsIcon.WidgetsIcon, overlay_widget: ScreenIcon.ScreenIcon, automod: ShieldIcon.ShieldIcon, chat_bot: RobotIcon.RobotIcon };
const result = size.fileFinishedImporting("modules/conjure/home/native/conjureHomeCategoryIcons.tsx");

export default obj;
