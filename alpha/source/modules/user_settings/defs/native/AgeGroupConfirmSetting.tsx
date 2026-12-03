// Module ID: 16461
// Function ID: 16462
// Name: AgeGroupConfirmSetting
// Dependencies: [8379, 11619, 16459, 2]

// Module 16461 (AgeGroupConfirmSetting)
import SettingsConstants from "SettingsConstants" /* 8379 */;
import AgeGroupScreenRowProps from "AgeGroupScreenRowProps" /* 16459 */;
import SettingBuilders from "SettingBuilders" /* 11619 */;
import size from "module_2" /* 2 */;

const MobileUserSettings = SettingsConstants.MobileUserSettings;
const createPressable = SettingBuilders.createPressable;
const obj = { parent: MobileUserSettings.ACCOUNT_AGE_GROUP_ASSIGNED_ADULT, usePredicate: AgeGroupScreenRowProps.useShowAssignedAdultAgeGroupRow };
const merged = Object.assign(AgeGroupScreenRowProps.AGE_GROUP_CONFIRM_ROW_PROPS);
const pressable = createPressable(obj);
const result = size.fileFinishedImporting("modules/user_settings/defs/native/AgeGroupConfirmSetting.tsx");

export default pressable;
