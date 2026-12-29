// Module ID: 18196
// Function ID: 18197
// Name: DeveloperModeSetting
// Dependencies: [8661, 12393, 1114, 5226, 2]

// Module 18196 (DeveloperModeSetting)
import intl2 from "intl" /* 1114 */;
import UserSettings from "UserSettings" /* 5226 */;
import SettingsConstants from "SettingsConstants" /* 8661 */;
import SettingBuilders from "SettingBuilders" /* 12393 */;
import size from "module_2" /* 2 */;

const MobileUserSettings = SettingsConstants.MobileUserSettings;
const obj = {
  useTitle() {
    const intl = intl2.intl;
    return intl.string(intl2.t.ObIb1Q);
  },
  parent: MobileUserSettings.ADVANCED,
  useValue: UserSettings.DeveloperMode.useSetting,
  onValueChange: UserSettings.DeveloperMode.updateSetting
};
const toggle = SettingBuilders.createToggle(obj);
const result = size.fileFinishedImporting("modules/user_settings/defs/native/DeveloperModeSetting.tsx");

export default toggle;
