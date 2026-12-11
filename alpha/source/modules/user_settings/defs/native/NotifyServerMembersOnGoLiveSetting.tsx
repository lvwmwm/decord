// Module ID: 18130
// Function ID: 18131
// Name: NotifyServerMembersOnGoLiveSetting
// Dependencies: [8475, 11856, 1113, 3117, 5062, 18131, 2]

// Module 18130 (NotifyServerMembersOnGoLiveSetting)
import intl2 from "intl" /* 1113 */;
import _modDef3117 from "module_3117" /* 3117 */;
import UserSettings from "UserSettings" /* 5062 */;
import SettingsConstants from "SettingsConstants" /* 8475 */;
import go_live_GoLiveNotificationUtils from "go_live/GoLiveNotificationUtils" /* 18131 */;
import SettingBuilders from "SettingBuilders" /* 11856 */;
import size from "module_2" /* 2 */;

const MobileUserSettings = SettingsConstants.MobileUserSettings;
const obj = {
  useTitle() {
    const intl = intl2.intl;
    return intl.string(_modDef3117["9l5u6A"]);
  },
  useDescription() {
    const intl = intl2.intl;
    return intl.string(_modDef3117.QcmgBF);
  },
  parent: MobileUserSettings.CONTENT_AND_SOCIAL_DISCORD,
  useValue: UserSettings.NotifyServerMembersOnGoLive.useSetting,
  onValueChange: go_live_GoLiveNotificationUtils.onNotifyServerMembersOnGoLiveSettingsChanged
};
const toggle = SettingBuilders.createToggle(obj);
const result = size.fileFinishedImporting("modules/user_settings/defs/native/NotifyServerMembersOnGoLiveSetting.tsx");

export default toggle;
