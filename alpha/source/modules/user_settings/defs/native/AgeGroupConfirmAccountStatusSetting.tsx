// Module ID: 17231
// Function ID: 17232
// Name: AgeGroupConfirmAccountStatusSetting
// Dependencies: [8658, 12307, 17226, 2]

// Module 17231 (AgeGroupConfirmAccountStatusSetting)
import SettingsConstants from "SettingsConstants" /* 8658 */;
import AgeGroupScreenRowProps from "AgeGroupScreenRowProps" /* 17226 */;
import SettingBuilders from "SettingBuilders" /* 12307 */;
import size from "module_2" /* 2 */;

const MobileUserSettings = SettingsConstants.MobileUserSettings;
const createPressable = SettingBuilders.createPressable;
const obj = { parent: MobileUserSettings.ACCOUNT_AGE_GROUP, usePredicate: AgeGroupScreenRowProps.useShowAccountStatusAgeGroupRow };
const merged = Object.assign(AgeGroupScreenRowProps.AGE_GROUP_CONFIRM_ROW_PROPS);
const pressable = createPressable(obj);
const result = size.fileFinishedImporting("modules/user_settings/defs/native/AgeGroupConfirmAccountStatusSetting.tsx");

export default pressable;
