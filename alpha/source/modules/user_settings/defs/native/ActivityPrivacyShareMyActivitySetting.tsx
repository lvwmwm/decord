// Module ID: 18330
// Function ID: 18331
// Name: ActivityPrivacyShareMyActivitySetting
// Dependencies: [8571, 11972, 1114, 3192, 5143, 2]

// Module 18330 (ActivityPrivacyShareMyActivitySetting)
import intl2 from "intl" /* 1114 */;
import _modDef3192 from "module_3192" /* 3192 */;
import UserSettings from "UserSettings" /* 5143 */;
import SettingsConstants from "SettingsConstants" /* 8571 */;
import SettingBuilders from "SettingBuilders" /* 11972 */;
import size from "module_2" /* 2 */;

const MobileUserSettings = SettingsConstants.MobileUserSettings;
const obj = {
  useTitle() {
    const intl = intl2.intl;
    return intl.string(_modDef3192.WhdCGP);
  },
  useDescription() {
    const intl = intl2.intl;
    return intl.string(_modDef3192.UQ9RHJ);
  },
  parent: MobileUserSettings.CONTENT_AND_SOCIAL_DISCORD,
  useValue: UserSettings.ShowCurrentGame.useSetting,
  onValueChange: UserSettings.ShowCurrentGame.updateSetting
};
const toggle = SettingBuilders.createToggle(obj);
const result = size.fileFinishedImporting("modules/user_settings/defs/native/ActivityPrivacyShareMyActivitySetting.tsx");

export default toggle;
