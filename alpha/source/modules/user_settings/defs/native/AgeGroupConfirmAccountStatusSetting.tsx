// Module ID: 17229
// Function ID: 17230
// Name: AgeGroupConfirmAccountStatusSetting
// Dependencies: [8656, 12305, 17224, 2]

// Module 17229 (AgeGroupConfirmAccountStatusSetting)
import SettingsConstants from "SettingsConstants" /* 8656 */;
import AgeGroupScreenRowProps from "AgeGroupScreenRowProps" /* 17224 */;
import SettingBuilders from "SettingBuilders" /* 12305 */;
import size from "module_2" /* 2 */;

const MobileUserSettings = SettingsConstants.MobileUserSettings;
const createPressable = SettingBuilders.createPressable;
const obj = { parent: MobileUserSettings.ACCOUNT_AGE_GROUP, usePredicate: AgeGroupScreenRowProps.useShowAccountStatusAgeGroupRow };
const merged = Object.assign(AgeGroupScreenRowProps.AGE_GROUP_CONFIRM_ROW_PROPS);
const pressable = createPressable(obj);
const result = size.fileFinishedImporting("modules/user_settings/defs/native/AgeGroupConfirmAccountStatusSetting.tsx");

export default pressable;
