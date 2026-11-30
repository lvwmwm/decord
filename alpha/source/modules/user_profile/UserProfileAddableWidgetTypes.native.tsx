// Module ID: 15006
// Function ID: 15007
// Name: UserProfileAddableWidgetTypes
// Dependencies: [6171, 2]

// Module 15006 (UserProfileAddableWidgetTypes)
import WidgetType from "WidgetType" /* 6171 */;
import size from "module_2" /* 2 */;

const items = [WidgetType.WidgetType.APPLICATION, WidgetType.WidgetType.FAVORITE_GAMES, WidgetType.WidgetType.PLAYED_GAMES, WidgetType.WidgetType.CURRENT_GAMES, WidgetType.WidgetType.WANT_TO_PLAY_GAMES];
const set = new Set(items);
const result = size.fileFinishedImporting("modules/user_profile/UserProfileAddableWidgetTypes.native.tsx");

export const ADDABLE_WIDGET_TYPES = set;
