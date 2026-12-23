// Module ID: 15406
// Function ID: 15407
// Name: UserProfileWidgetRemoveGameButton
// Dependencies: [19, 502, 8977, 21, 8271, 6139, 575, 1114, 11027, 5405, 9092, 2]
// Exports: default

// Module 15406 (UserProfileWidgetRemoveGameButton)
import Fragment from "Fragment" /* 21 */;
import nativeDefault from "native" /* 575 */;
import intl2 from "intl" /* 1114 */;
import AccessibilityAnnouncer2 from "AccessibilityAnnouncer" /* 5405 */;
import TrashIcon2 from "TrashIcon" /* 6139 */;
import IconButton2 from "IconButton" /* 8271 */;
import Constants from "Constants" /* 8977 */;
import UserProfileAnalyticsUtils from "UserProfileAnalyticsUtils" /* 9092 */;
import WidgetUtils from "WidgetUtils" /* 11027 */;
import react from "react" /* 19 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import size from "module_2" /* 2 */;

let closure_4 = Constants.TrackUserProfileEditActions;
const jsx = Fragment.jsx;
let result = size.fileFinishedImporting("modules/user_profile/native/UserProfileWidgetRemoveGameButton.tsx");

export default function UserProfileWidgetRemoveGameButton(gameName) {
  let constants;
  let gameId;
  let widgetEdited;
  ({ widgetType: require, gameId: importDefault, onRemove: dependencyMap } = gameName);
  gameName = gameName.gameName;
  const IconButton = IconButton2.IconButton;
  let obj2 = { size: "sm", color: nativeDefault.colors.CONTROL_OVERLAY_SECONDARY_TEXT_DEFAULT };
  const TrashIcon = TrashIcon2.TrashIcon;
  let intl = intl2.intl;
  return <IconButton size="sm" variant="secondary-overlay" icon={null} accessibilityLabel={intl.formatToPlainString(intl2.t.unLAkl, { gameName })} onPress={function handleRemove() {
    const obj = WidgetUtils;
    const result = obj.removePendingGameFromWidget(require, importDefault);
    const AccessibilityAnnouncer = AccessibilityAnnouncer2.AccessibilityAnnouncer;
    const announce = AccessibilityAnnouncer.announce;
    const intl = intl2.intl;
    announce(intl.string(intl2.t["08HmMj"]));
    const obj2 = UserProfileAnalyticsUtils;
    const obj3 = { userId: AuthenticationStore.getId(), action: constants.GAME_REMOVED, widgetEdited: require, gameId: importDefault };
    const result1 = obj2.trackUserProfileEditAction(obj3);
    const tmp = importDefault;
    if (dependencyMap != null) {
      dependencyMap(tmp);
    }
  }} />;
};
