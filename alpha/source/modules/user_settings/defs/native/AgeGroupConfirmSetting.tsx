// Module ID: 16603
// Function ID: 16604
// Name: AgeGroupConfirmSetting
// Dependencies: [8416, 11739, 16601, 2]

// Module 16603 (AgeGroupConfirmSetting)
import SettingsConstants from "SettingsConstants" /* 8416 */;
import AgeGroupScreenRowProps from "AgeGroupScreenRowProps" /* 16601 */;
import SettingBuilders from "SettingBuilders" /* 11739 */;
import size from "module_2" /* 2 */;

const MobileUserSettings = SettingsConstants.MobileUserSettings;
const createPressable = SettingBuilders.createPressable;
const obj = { parent: MobileUserSettings.ACCOUNT_AGE_GROUP_ASSIGNED_ADULT, usePredicate: AgeGroupScreenRowProps.useShowAssignedAdultAgeGroupRow };
const merged = Object.assign(AgeGroupScreenRowProps.AGE_GROUP_CONFIRM_ROW_PROPS);
const pressable = createPressable(obj);
const result = size.fileFinishedImporting("modules/user_settings/defs/native/AgeGroupConfirmSetting.tsx");

export default pressable;
