// Module ID: 18454
// Function ID: 18455
// Name: NotifyServerMembersOnGoLiveSetting
// Dependencies: [8586, 11993, 1114, 3200, 5155, 18455, 2]

// Module 18454 (NotifyServerMembersOnGoLiveSetting)
import intl2 from "intl" /* 1114 */;
import _modDef3200 from "module_3200" /* 3200 */;
import UserSettings from "UserSettings" /* 5155 */;
import SettingsConstants from "SettingsConstants" /* 8586 */;
import go_live_GoLiveNotificationUtils from "go_live/GoLiveNotificationUtils" /* 18455 */;
import SettingBuilders from "SettingBuilders" /* 11993 */;
import size from "module_2" /* 2 */;

const MobileUserSettings = SettingsConstants.MobileUserSettings;
const obj = {
  useTitle() {
    const intl = intl2.intl;
    return intl.string(_modDef3200["9l5u6A"]);
  },
  useDescription() {
    const intl = intl2.intl;
    return intl.string(_modDef3200.QcmgBF);
  },
  parent: MobileUserSettings.CONTENT_AND_SOCIAL_DISCORD,
  useValue: UserSettings.NotifyServerMembersOnGoLive.useSetting,
  onValueChange: go_live_GoLiveNotificationUtils.onNotifyServerMembersOnGoLiveSettingsChanged
};
const toggle = SettingBuilders.createToggle(obj);
const result = size.fileFinishedImporting("modules/user_settings/defs/native/NotifyServerMembersOnGoLiveSetting.tsx");

export default toggle;
