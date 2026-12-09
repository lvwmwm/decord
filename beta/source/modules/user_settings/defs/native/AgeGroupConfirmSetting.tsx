// Module ID: 16651
// Function ID: 16652
// Name: AgeGroupConfirmSetting
// Dependencies: [8417, 11776, 16649, 2]

// Module 16651 (AgeGroupConfirmSetting)
import SettingsConstants from "SettingsConstants" /* 8417 */;
import AgeGroupScreenRowProps from "AgeGroupScreenRowProps" /* 16649 */;
import SettingBuilders from "SettingBuilders" /* 11776 */;
import size from "module_2" /* 2 */;

const MobileUserSettings = SettingsConstants.MobileUserSettings;
const createPressable = SettingBuilders.createPressable;
const obj = { parent: MobileUserSettings.ACCOUNT_AGE_GROUP_ASSIGNED_ADULT, usePredicate: AgeGroupScreenRowProps.useShowAssignedAdultAgeGroupRow };
const merged = Object.assign(AgeGroupScreenRowProps.AGE_GROUP_CONFIRM_ROW_PROPS);
const pressable = createPressable(obj);
const result = size.fileFinishedImporting("modules/user_settings/defs/native/AgeGroupConfirmSetting.tsx");

export default pressable;
