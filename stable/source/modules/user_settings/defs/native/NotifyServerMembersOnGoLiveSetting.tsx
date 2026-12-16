// Module ID: 18048
// Function ID: 18049
// Name: NotifyServerMembersOnGoLiveSetting
// Dependencies: [8419, 11778, 1113, 3112, 5013, 18049, 2]

// Module 18048 (NotifyServerMembersOnGoLiveSetting)
import intl2 from "intl" /* 1113 */;
import _modDef3112 from "module_3112" /* 3112 */;
import UserSettings from "UserSettings" /* 5013 */;
import SettingsConstants from "SettingsConstants" /* 8419 */;
import go_live_GoLiveNotificationUtils from "go_live/GoLiveNotificationUtils" /* 18049 */;
import SettingBuilders from "SettingBuilders" /* 11778 */;
import size from "module_2" /* 2 */;

const MobileUserSettings = SettingsConstants.MobileUserSettings;
const obj = {
  useTitle() {
    const intl = intl2.intl;
    return intl.string(_modDef3112["9l5u6A"]);
  },
  useDescription() {
    const intl = intl2.intl;
    return intl.string(_modDef3112.QcmgBF);
  },
  parent: MobileUserSettings.CONTENT_AND_SOCIAL_DISCORD,
  useValue: UserSettings.NotifyServerMembersOnGoLive.useSetting,
  onValueChange: go_live_GoLiveNotificationUtils.onNotifyServerMembersOnGoLiveSettingsChanged
};
const toggle = SettingBuilders.createToggle(obj);
const result = size.fileFinishedImporting("modules/user_settings/defs/native/NotifyServerMembersOnGoLiveSetting.tsx");

export default toggle;
