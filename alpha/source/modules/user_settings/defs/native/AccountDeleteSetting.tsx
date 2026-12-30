// Module ID: 17441
// Function ID: 17442
// Name: AccountDeleteSetting
// Dependencies: [8658, 17442, 12411, 1114, 2]

// Module 17441 (AccountDeleteSetting)
import intl2 from "intl" /* 1114 */;
import SettingsConstants from "SettingsConstants" /* 8658 */;
import handleDisableAccountDefault from "handleDisableAccount" /* 17442 */;
import SettingBuilders from "SettingBuilders" /* 12411 */;
import size from "module_2" /* 2 */;

const MobileUserSettings = SettingsConstants.MobileUserSettings;
const obj = {
  useTitle() {
    const intl = intl2.intl;
    return intl.string(intl2.t["8lQ2rR"]);
  },
  parent: MobileUserSettings.ACCOUNT,
  variant: "danger",
  onPress: function handlePress() {
    handleDisableAccountDefault(true);
  }
};
const pressable = SettingBuilders.createPressable(obj);
const result = size.fileFinishedImporting("modules/user_settings/defs/native/AccountDeleteSetting.tsx");

export default pressable;
