// Module ID: 18046
// Function ID: 18047
// Name: NotifyServerMembersOnGoLiveSetting
// Dependencies: [8417, 11776, 1113, 3110, 5011, 18047, 2]

// Module 18046 (NotifyServerMembersOnGoLiveSetting)
import intl2 from "intl" /* 1113 */;
import _modDef3110 from "module_3110" /* 3110 */;
import UserSettings from "UserSettings" /* 5011 */;
import SettingsConstants from "SettingsConstants" /* 8417 */;
import go_live_GoLiveNotificationUtils from "go_live/GoLiveNotificationUtils" /* 18047 */;
import SettingBuilders from "SettingBuilders" /* 11776 */;
import size from "module_2" /* 2 */;

const MobileUserSettings = SettingsConstants.MobileUserSettings;
const obj = {
  useTitle() {
    const intl = intl2.intl;
    return intl.string(_modDef3110["9l5u6A"]);
  },
  useDescription() {
    const intl = intl2.intl;
    return intl.string(_modDef3110.QcmgBF);
  },
  parent: MobileUserSettings.CONTENT_AND_SOCIAL_DISCORD,
  useValue: UserSettings.NotifyServerMembersOnGoLive.useSetting,
  onValueChange: go_live_GoLiveNotificationUtils.onNotifyServerMembersOnGoLiveSettingsChanged
};
const toggle = SettingBuilders.createToggle(obj);
const result = size.fileFinishedImporting("modules/user_settings/defs/native/NotifyServerMembersOnGoLiveSetting.tsx");

export default toggle;
