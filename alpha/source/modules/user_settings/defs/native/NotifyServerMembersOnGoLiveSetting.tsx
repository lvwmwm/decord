// Module ID: 17921
// Function ID: 17922
// Name: NotifyServerMembersOnGoLiveSetting
// Dependencies: [8444, 11686, 1113, 3140, 5043, 17922, 2]

// Module 17921 (NotifyServerMembersOnGoLiveSetting)
import intl2 from "intl" /* 1113 */;
import _modDef3140 from "module_3140" /* 3140 */;
import UserSettings from "UserSettings" /* 5043 */;
import SettingsConstants from "SettingsConstants" /* 8444 */;
import go_live_GoLiveNotificationUtils from "go_live/GoLiveNotificationUtils" /* 17922 */;
import SettingBuilders from "SettingBuilders" /* 11686 */;
import size from "module_2" /* 2 */;

const MobileUserSettings = SettingsConstants.MobileUserSettings;
const obj = {
  useTitle() {
    const intl = intl2.intl;
    return intl.string(_modDef3140["9l5u6A"]);
  },
  useDescription() {
    const intl = intl2.intl;
    return intl.string(_modDef3140.QcmgBF);
  },
  parent: MobileUserSettings.CONTENT_AND_SOCIAL_DISCORD,
  useValue: UserSettings.NotifyServerMembersOnGoLive.useSetting,
  onValueChange: go_live_GoLiveNotificationUtils.onNotifyServerMembersOnGoLiveSettingsChanged
};
const toggle = SettingBuilders.createToggle(obj);
const result = size.fileFinishedImporting("modules/user_settings/defs/native/NotifyServerMembersOnGoLiveSetting.tsx");

export default toggle;
