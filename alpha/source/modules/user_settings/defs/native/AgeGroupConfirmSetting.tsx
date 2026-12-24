// Module ID: 17240
// Function ID: 17241
// Name: AgeGroupConfirmSetting
// Dependencies: [8660, 12313, 17238, 2]

// Module 17240 (AgeGroupConfirmSetting)
import SettingsConstants from "SettingsConstants" /* 8660 */;
import AgeGroupScreenRowProps from "AgeGroupScreenRowProps" /* 17238 */;
import SettingBuilders from "SettingBuilders" /* 12313 */;
import size from "module_2" /* 2 */;

const MobileUserSettings = SettingsConstants.MobileUserSettings;
const createPressable = SettingBuilders.createPressable;
const obj = { parent: MobileUserSettings.ACCOUNT_AGE_GROUP_ASSIGNED_ADULT, usePredicate: AgeGroupScreenRowProps.useShowAssignedAdultAgeGroupRow };
const merged = Object.assign(AgeGroupScreenRowProps.AGE_GROUP_CONFIRM_ROW_PROPS);
const pressable = createPressable(obj);
const result = size.fileFinishedImporting("modules/user_settings/defs/native/AgeGroupConfirmSetting.tsx");

export default pressable;
