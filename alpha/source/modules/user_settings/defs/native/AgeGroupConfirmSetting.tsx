// Module ID: 16886
// Function ID: 16887
// Name: AgeGroupConfirmSetting
// Dependencies: [8561, 11960, 16884, 2]

// Module 16886 (AgeGroupConfirmSetting)
import SettingsConstants from "SettingsConstants" /* 8561 */;
import AgeGroupScreenRowProps from "AgeGroupScreenRowProps" /* 16884 */;
import SettingBuilders from "SettingBuilders" /* 11960 */;
import size from "module_2" /* 2 */;

const MobileUserSettings = SettingsConstants.MobileUserSettings;
const createPressable = SettingBuilders.createPressable;
const obj = { parent: MobileUserSettings.ACCOUNT_AGE_GROUP_ASSIGNED_ADULT, usePredicate: AgeGroupScreenRowProps.useShowAssignedAdultAgeGroupRow };
const merged = Object.assign(AgeGroupScreenRowProps.AGE_GROUP_CONFIRM_ROW_PROPS);
const pressable = createPressable(obj);
const result = size.fileFinishedImporting("modules/user_settings/defs/native/AgeGroupConfirmSetting.tsx");

export default pressable;
