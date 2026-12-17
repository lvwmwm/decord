// Module ID: 18338
// Function ID: 18339
// Name: NotifyFriendsOnProfileUpdateSetting
// Dependencies: [8571, 11972, 1114, 3224, 5143, 18339, 2]

// Module 18338 (NotifyFriendsOnProfileUpdateSetting)
import intl2 from "intl" /* 1114 */;
import _modDef3224 from "module_3224" /* 3224 */;
import UserSettings from "UserSettings" /* 5143 */;
import SettingsConstants from "SettingsConstants" /* 8571 */;
import NotifyFriendsOnProfileUpdateUtils from "NotifyFriendsOnProfileUpdateUtils" /* 18339 */;
import SettingBuilders from "SettingBuilders" /* 11972 */;
import size from "module_2" /* 2 */;

const MobileUserSettings = SettingsConstants.MobileUserSettings;
const obj = {
  useTitle() {
    const intl = intl2.intl;
    return intl.string(_modDef3224.F3llsQ);
  },
  useDescription() {
    const intl = intl2.intl;
    return intl.string(_modDef3224["6goWcz"]);
  },
  parent: MobileUserSettings.DATA_AND_PRIVACY,
  useValue: UserSettings.NotifyFriendsOnProfileUpdate.useSetting,
  onValueChange: NotifyFriendsOnProfileUpdateUtils.onNotifyFriendsOnProfileUpdateSettingsChanged
};
const toggle = SettingBuilders.createToggle(obj);
const result = size.fileFinishedImporting("modules/user_settings/defs/native/NotifyFriendsOnProfileUpdateSetting.tsx");

export default toggle;
