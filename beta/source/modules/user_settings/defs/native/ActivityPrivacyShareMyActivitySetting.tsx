// Module ID: 17681
// Function ID: 17682
// Name: ActivityPrivacyShareMyActivitySetting
// Dependencies: [9613, 12029, 1112, 3067, 4926, 2]

// Module 17681 (ActivityPrivacyShareMyActivitySetting)
import intl2 from "intl" /* 1112 */;
import _modDef3067 from "module_3067" /* 3067 */;
import UserSettings from "UserSettings" /* 4926 */;
import SettingsConstants from "SettingsConstants" /* 9613 */;
import SettingBuilders from "SettingBuilders" /* 12029 */;
import size from "module_2" /* 2 */;

const MobileUserSettings = SettingsConstants.MobileUserSettings;
const obj = {
  useTitle() {
    const intl = intl2.intl;
    return intl.string(_modDef3067.WhdCGP);
  },
  useDescription() {
    const intl = intl2.intl;
    return intl.string(_modDef3067.UQ9RHJ);
  },
  parent: MobileUserSettings.CONTENT_AND_SOCIAL_DISCORD,
  useValue: UserSettings.ShowCurrentGame.useSetting,
  onValueChange: UserSettings.ShowCurrentGame.updateSetting
};
const toggle = SettingBuilders.createToggle(obj);
const result = size.fileFinishedImporting("modules/user_settings/defs/native/ActivityPrivacyShareMyActivitySetting.tsx");

export default toggle;
