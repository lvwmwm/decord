// Module ID: 18085
// Function ID: 18086
// Name: NotifyServerMembersOnGoLiveSetting
// Dependencies: [8439, 11818, 1113, 3113, 5028, 18086, 2]

// Module 18085 (NotifyServerMembersOnGoLiveSetting)
import intl2 from "intl" /* 1113 */;
import _modDef3113 from "module_3113" /* 3113 */;
import UserSettings from "UserSettings" /* 5028 */;
import SettingsConstants from "SettingsConstants" /* 8439 */;
import go_live_GoLiveNotificationUtils from "go_live/GoLiveNotificationUtils" /* 18086 */;
import SettingBuilders from "SettingBuilders" /* 11818 */;
import size from "module_2" /* 2 */;

const MobileUserSettings = SettingsConstants.MobileUserSettings;
const obj = {
  useTitle() {
    const intl = intl2.intl;
    return intl.string(_modDef3113["9l5u6A"]);
  },
  useDescription() {
    const intl = intl2.intl;
    return intl.string(_modDef3113.QcmgBF);
  },
  parent: MobileUserSettings.CONTENT_AND_SOCIAL_DISCORD,
  useValue: UserSettings.NotifyServerMembersOnGoLive.useSetting,
  onValueChange: go_live_GoLiveNotificationUtils.onNotifyServerMembersOnGoLiveSettingsChanged
};
const toggle = SettingBuilders.createToggle(obj);
const result = size.fileFinishedImporting("modules/user_settings/defs/native/NotifyServerMembersOnGoLiveSetting.tsx");

export default toggle;
