// Module ID: 16792
// Function ID: 16793
// Name: AgeGroupConfirmSetting
// Dependencies: [8485, 11882, 16790, 2]

// Module 16792 (AgeGroupConfirmSetting)
import SettingsConstants from "SettingsConstants" /* 8485 */;
import AgeGroupScreenRowProps from "AgeGroupScreenRowProps" /* 16790 */;
import SettingBuilders from "SettingBuilders" /* 11882 */;
import size from "module_2" /* 2 */;

const MobileUserSettings = SettingsConstants.MobileUserSettings;
const createPressable = SettingBuilders.createPressable;
const obj = { parent: MobileUserSettings.ACCOUNT_AGE_GROUP_ASSIGNED_ADULT, usePredicate: AgeGroupScreenRowProps.useShowAssignedAdultAgeGroupRow };
const merged = Object.assign(AgeGroupScreenRowProps.AGE_GROUP_CONFIRM_ROW_PROPS);
const pressable = createPressable(obj);
const result = size.fileFinishedImporting("modules/user_settings/defs/native/AgeGroupConfirmSetting.tsx");

export default pressable;
