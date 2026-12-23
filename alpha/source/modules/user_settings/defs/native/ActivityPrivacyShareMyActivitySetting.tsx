// Module ID: 18624
// Function ID: 18625
// Name: ActivityPrivacyShareMyActivitySetting
// Dependencies: [8656, 12305, 1114, 3233, 5224, 2]

// Module 18624 (ActivityPrivacyShareMyActivitySetting)
import intl2 from "intl" /* 1114 */;
import _modDef3233 from "module_3233" /* 3233 */;
import UserSettings from "UserSettings" /* 5224 */;
import SettingsConstants from "SettingsConstants" /* 8656 */;
import SettingBuilders from "SettingBuilders" /* 12305 */;
import size from "module_2" /* 2 */;

const MobileUserSettings = SettingsConstants.MobileUserSettings;
const obj = {
  useTitle() {
    const intl = intl2.intl;
    return intl.string(_modDef3233.WhdCGP);
  },
  useDescription() {
    const intl = intl2.intl;
    return intl.string(_modDef3233.UQ9RHJ);
  },
  parent: MobileUserSettings.CONTENT_AND_SOCIAL_DISCORD,
  useValue: UserSettings.ShowCurrentGame.useSetting,
  onValueChange: UserSettings.ShowCurrentGame.updateSetting
};
const toggle = SettingBuilders.createToggle(obj);
const result = size.fileFinishedImporting("modules/user_settings/defs/native/ActivityPrivacyShareMyActivitySetting.tsx");

export default toggle;
