// Module ID: 16528
// Function ID: 16529
// Name: AgeGroupConfirmSetting
// Dependencies: [8444, 11686, 16526, 2]

// Module 16528 (AgeGroupConfirmSetting)
import SettingsConstants from "SettingsConstants" /* 8444 */;
import AgeGroupScreenRowProps from "AgeGroupScreenRowProps" /* 16526 */;
import SettingBuilders from "SettingBuilders" /* 11686 */;
import size from "module_2" /* 2 */;

const MobileUserSettings = SettingsConstants.MobileUserSettings;
const createPressable = SettingBuilders.createPressable;
const obj = { parent: MobileUserSettings.ACCOUNT_AGE_GROUP_ASSIGNED_ADULT, usePredicate: AgeGroupScreenRowProps.useShowAssignedAdultAgeGroupRow };
const merged = Object.assign(AgeGroupScreenRowProps.AGE_GROUP_CONFIRM_ROW_PROPS);
const pressable = createPressable(obj);
const result = size.fileFinishedImporting("modules/user_settings/defs/native/AgeGroupConfirmSetting.tsx");

export default pressable;
