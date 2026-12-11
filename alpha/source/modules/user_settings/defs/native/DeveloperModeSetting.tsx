// Module ID: 17688
// Function ID: 17689
// Name: DeveloperModeSetting
// Dependencies: [8480, 11869, 1113, 5066, 2]

// Module 17688 (DeveloperModeSetting)
import intl2 from "intl" /* 1113 */;
import UserSettings from "UserSettings" /* 5066 */;
import SettingsConstants from "SettingsConstants" /* 8480 */;
import SettingBuilders from "SettingBuilders" /* 11869 */;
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
