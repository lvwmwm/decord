// Module ID: 17867
// Function ID: 17868
// Name: DisableStreamPreviewsSetting
// Dependencies: [8444, 5043, 11686, 1113, 2]

// Module 17867 (DisableStreamPreviewsSetting)
import intl2 from "intl" /* 1113 */;
import UserSettings from "UserSettings" /* 5043 */;
import SettingsConstants from "SettingsConstants" /* 8444 */;
import SettingBuilders from "SettingBuilders" /* 11686 */;
import size from "module_2" /* 2 */;

const MobileUserSettings = SettingsConstants.MobileUserSettings;
const obj = {
  useTitle() {
    const intl = intl2.intl;
    return intl.string(intl2.t["1CzWUK"]);
  },
  useDescription() {
    const intl = intl2.intl;
    return intl.string(intl2.t.jTNPHM);
  },
  parent: MobileUserSettings.VOICE,
  useValue() {
    const DisableStreamPreviews = UserSettings.DisableStreamPreviews;
    let flag = DisableStreamPreviews.useSetting();
    if (flag == null) {
      flag = false;
    }
    return flag;
  },
  onValueChange: UserSettings.DisableStreamPreviews.updateSetting
};
const toggle = SettingBuilders.createToggle(obj);
const result = size.fileFinishedImporting("modules/user_settings/defs/native/DisableStreamPreviewsSetting.tsx");

export default toggle;
