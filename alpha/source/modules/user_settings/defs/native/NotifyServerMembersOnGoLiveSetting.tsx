// Module ID: 18519
// Function ID: 18520
// Name: NotifyServerMembersOnGoLiveSetting
// Dependencies: [8558, 12191, 1114, 3170, 5127, 18520, 2]

// Module 18519 (NotifyServerMembersOnGoLiveSetting)
import intl2 from "intl" /* 1114 */;
import _modDef3170 from "module_3170" /* 3170 */;
import UserSettings from "UserSettings" /* 5127 */;
import SettingsConstants from "SettingsConstants" /* 8558 */;
import go_live_GoLiveNotificationUtils from "go_live/GoLiveNotificationUtils" /* 18520 */;
import SettingBuilders from "SettingBuilders" /* 12191 */;
import size from "module_2" /* 2 */;

const MobileUserSettings = SettingsConstants.MobileUserSettings;
const obj = {
  useTitle() {
    const intl = intl2.intl;
    return intl.string(_modDef3170["9l5u6A"]);
  },
  useDescription() {
    const intl = intl2.intl;
    return intl.string(_modDef3170.QcmgBF);
  },
  parent: MobileUserSettings.CONTENT_AND_SOCIAL_DISCORD,
  useValue: UserSettings.NotifyServerMembersOnGoLive.useSetting,
  onValueChange: go_live_GoLiveNotificationUtils.onNotifyServerMembersOnGoLiveSettingsChanged
};
const toggle = SettingBuilders.createToggle(obj);
const result = size.fileFinishedImporting("modules/user_settings/defs/native/NotifyServerMembersOnGoLiveSetting.tsx");

export default toggle;
