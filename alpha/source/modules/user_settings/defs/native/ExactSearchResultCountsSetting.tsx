// Module ID: 17960
// Function ID: 17961
// Name: ExactSearchResultCountsSetting
// Dependencies: [8661, 1114, 12315, 5226, 2]

// Module 17960 (ExactSearchResultCountsSetting)
import intl2 from "intl" /* 1114 */;
import UserSettings from "UserSettings" /* 5226 */;
import SettingsConstants from "SettingsConstants" /* 8661 */;
import SettingBuilders from "SettingBuilders" /* 12315 */;
import size from "module_2" /* 2 */;

const MobileUserSettings = SettingsConstants.MobileUserSettings;
const obj = {
  useTitle() {
    const intl = intl2.intl;
    return intl.string(intl2.t.aP91Ud);
  },
  parent: MobileUserSettings.APPEARANCE,
  useValue: UserSettings.SearchResultExactCountEnabled.useSetting,
  onValueChange: UserSettings.SearchResultExactCountEnabled.updateSetting,
  useDescription: function useSearchResultExactCountDescription() {
    const intl = intl2.intl;
    return intl.string(intl2.t.qx4cha);
  }
};
const toggle = SettingBuilders.createToggle(obj);
const result = size.fileFinishedImporting("modules/user_settings/defs/native/ExactSearchResultCountsSetting.tsx");

export default toggle;
