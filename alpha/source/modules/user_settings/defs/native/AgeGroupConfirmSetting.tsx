// Module ID: 16762
// Function ID: 16763
// Name: AgeGroupConfirmSetting
// Dependencies: [8480, 11869, 16760, 2]

// Module 16762 (AgeGroupConfirmSetting)
import SettingsConstants from "SettingsConstants" /* 8480 */;
import AgeGroupScreenRowProps from "AgeGroupScreenRowProps" /* 16760 */;
import SettingBuilders from "SettingBuilders" /* 11869 */;
import size from "module_2" /* 2 */;

const MobileUserSettings = SettingsConstants.MobileUserSettings;
const createPressable = SettingBuilders.createPressable;
const obj = { parent: MobileUserSettings.ACCOUNT_AGE_GROUP_ASSIGNED_ADULT, usePredicate: AgeGroupScreenRowProps.useShowAssignedAdultAgeGroupRow };
const merged = Object.assign(AgeGroupScreenRowProps.AGE_GROUP_CONFIRM_ROW_PROPS);
const pressable = createPressable(obj);
const result = size.fileFinishedImporting("modules/user_settings/defs/native/AgeGroupConfirmSetting.tsx");

export default pressable;
