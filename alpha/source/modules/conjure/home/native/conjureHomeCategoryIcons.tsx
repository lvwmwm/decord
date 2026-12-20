// Module ID: 19700
// Function ID: 19701
// Name: conjureHomeCategoryIcons
// Dependencies: [7998, 6898, 19701, 9667, 11173, 12444, 2]

// Module 19700 (conjureHomeCategoryIcons)
import AppsIcon from "AppsIcon" /* 6898 */;
import GameControllerIcon from "GameControllerIcon" /* 7998 */;
import ScreenIcon from "ScreenIcon" /* 9667 */;
import ShieldIcon from "ShieldIcon" /* 11173 */;
import RobotIcon from "RobotIcon" /* 12444 */;
import WidgetsIcon from "WidgetsIcon" /* 19701 */;
import size from "module_2" /* 2 */;

const obj = { games: GameControllerIcon.GameControllerIcon, apps: AppsIcon.AppsIcon, profile_widget: WidgetsIcon.WidgetsIcon, overlay_widget: ScreenIcon.ScreenIcon, automod: ShieldIcon.ShieldIcon, chat_bot: RobotIcon.RobotIcon };
const result = size.fileFinishedImporting("modules/conjure/home/native/conjureHomeCategoryIcons.tsx");

export default obj;
