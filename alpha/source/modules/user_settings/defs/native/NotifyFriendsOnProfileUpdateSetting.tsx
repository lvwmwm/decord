// Module ID: 18295
// Function ID: 18296
// Name: NotifyFriendsOnProfileUpdateSetting
// Dependencies: [8561, 11960, 1114, 3221, 5138, 18296, 2]

// Module 18295 (NotifyFriendsOnProfileUpdateSetting)
import intl2 from "intl" /* 1114 */;
import _modDef3221 from "module_3221" /* 3221 */;
import UserSettings from "UserSettings" /* 5138 */;
import SettingsConstants from "SettingsConstants" /* 8561 */;
import NotifyFriendsOnProfileUpdateUtils from "NotifyFriendsOnProfileUpdateUtils" /* 18296 */;
import SettingBuilders from "SettingBuilders" /* 11960 */;
import size from "module_2" /* 2 */;

const MobileUserSettings = SettingsConstants.MobileUserSettings;
const obj = {
  useTitle() {
    const intl = intl2.intl;
    return intl.string(_modDef3221.F3llsQ);
  },
  useDescription() {
    const intl = intl2.intl;
    return intl.string(_modDef3221["6goWcz"]);
  },
  parent: MobileUserSettings.DATA_AND_PRIVACY,
  useValue: UserSettings.NotifyFriendsOnProfileUpdate.useSetting,
  onValueChange: NotifyFriendsOnProfileUpdateUtils.onNotifyFriendsOnProfileUpdateSettingsChanged
};
const toggle = SettingBuilders.createToggle(obj);
const result = size.fileFinishedImporting("modules/user_settings/defs/native/NotifyFriendsOnProfileUpdateSetting.tsx");

export default toggle;
