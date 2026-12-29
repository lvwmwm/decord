// Module ID: 17297
// Function ID: 17298
// Name: AgeGroupConfirmSetting
// Dependencies: [8661, 12393, 17295, 2]

// Module 17297 (AgeGroupConfirmSetting)
import SettingsConstants from "SettingsConstants" /* 8661 */;
import AgeGroupScreenRowProps from "AgeGroupScreenRowProps" /* 17295 */;
import SettingBuilders from "SettingBuilders" /* 12393 */;
import size from "module_2" /* 2 */;

const MobileUserSettings = SettingsConstants.MobileUserSettings;
const createPressable = SettingBuilders.createPressable;
const obj = { parent: MobileUserSettings.ACCOUNT_AGE_GROUP_ASSIGNED_ADULT, usePredicate: AgeGroupScreenRowProps.useShowAssignedAdultAgeGroupRow };
const merged = Object.assign(AgeGroupScreenRowProps.AGE_GROUP_CONFIRM_ROW_PROPS);
const pressable = createPressable(obj);
const result = size.fileFinishedImporting("modules/user_settings/defs/native/AgeGroupConfirmSetting.tsx");

export default pressable;
