// Module ID: 17379
// Function ID: 17380
// Name: AgeGroupConfirmSetting
// Dependencies: [8658, 12528, 17377, 2]

// Module 17379 (AgeGroupConfirmSetting)
import SettingsConstants from "SettingsConstants" /* 8658 */;
import AgeGroupScreenRowProps from "AgeGroupScreenRowProps" /* 17377 */;
import SettingBuilders from "SettingBuilders" /* 12528 */;
import size from "module_2" /* 2 */;

const MobileUserSettings = SettingsConstants.MobileUserSettings;
const createPressable = SettingBuilders.createPressable;
const obj = { parent: MobileUserSettings.ACCOUNT_AGE_GROUP_ASSIGNED_ADULT, usePredicate: AgeGroupScreenRowProps.useShowAssignedAdultAgeGroupRow };
const merged = Object.assign(AgeGroupScreenRowProps.AGE_GROUP_CONFIRM_ROW_PROPS);
const pressable = createPressable(obj);
const result = size.fileFinishedImporting("modules/user_settings/defs/native/AgeGroupConfirmSetting.tsx");

export default pressable;
