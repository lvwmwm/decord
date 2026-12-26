// Module ID: 19837
// Function ID: 19838
// Name: conjureHomeCategoryIcons
// Dependencies: [8100, 6996, 19838, 9786, 11335, 12609, 2]

// Module 19837 (conjureHomeCategoryIcons)
import AppsIcon from "AppsIcon" /* 6996 */;
import GameControllerIcon from "GameControllerIcon" /* 8100 */;
import ScreenIcon from "ScreenIcon" /* 9786 */;
import ShieldIcon from "ShieldIcon" /* 11335 */;
import RobotIcon from "RobotIcon" /* 12609 */;
import WidgetsIcon from "WidgetsIcon" /* 19838 */;
import size from "module_2" /* 2 */;

const obj = { games: GameControllerIcon.GameControllerIcon, apps: AppsIcon.AppsIcon, profile_widget: WidgetsIcon.WidgetsIcon, overlay_widget: ScreenIcon.ScreenIcon, automod: ShieldIcon.ShieldIcon, chat_bot: RobotIcon.RobotIcon };
const result = size.fileFinishedImporting("modules/conjure/home/native/conjureHomeCategoryIcons.tsx");

export default obj;
