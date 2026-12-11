// Module ID: 16845
// Function ID: 16846
// Name: AccountDeleteSetting
// Dependencies: [8480, 16846, 11869, 1113, 2]

// Module 16845 (AccountDeleteSetting)
import intl2 from "intl" /* 1113 */;
import SettingsConstants from "SettingsConstants" /* 8480 */;
import handleDisableAccountDefault from "handleDisableAccount" /* 16846 */;
import SettingBuilders from "SettingBuilders" /* 11869 */;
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
