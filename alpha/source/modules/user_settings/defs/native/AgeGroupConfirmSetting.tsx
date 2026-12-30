// Module ID: 17358
// Function ID: 17359
// Name: AgeGroupConfirmSetting
// Dependencies: [8658, 12411, 17356, 2]

// Module 17358 (AgeGroupConfirmSetting)
import SettingsConstants from "SettingsConstants" /* 8658 */;
import AgeGroupScreenRowProps from "AgeGroupScreenRowProps" /* 17356 */;
import SettingBuilders from "SettingBuilders" /* 12411 */;
import size from "module_2" /* 2 */;

const MobileUserSettings = SettingsConstants.MobileUserSettings;
const createPressable = SettingBuilders.createPressable;
const obj = { parent: MobileUserSettings.ACCOUNT_AGE_GROUP_ASSIGNED_ADULT, usePredicate: AgeGroupScreenRowProps.useShowAssignedAdultAgeGroupRow };
const merged = Object.assign(AgeGroupScreenRowProps.AGE_GROUP_CONFIRM_ROW_PROPS);
const pressable = createPressable(obj);
const result = size.fileFinishedImporting("modules/user_settings/defs/native/AgeGroupConfirmSetting.tsx");

export default pressable;
