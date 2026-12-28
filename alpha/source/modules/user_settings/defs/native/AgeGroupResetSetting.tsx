// Module ID: 17250
// Function ID: 17251
// Name: AgeGroupResetSetting
// Dependencies: [8661, 21, 12315, 1114, 3719, 17251, 5847, 17247, 2]

// Module 17250 (AgeGroupResetSetting)
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1114 */;
import _modDef3719 from "module_3719" /* 3719 */;
import useAlertStore from "useAlertStore" /* 5847 */;
import SettingsConstants from "SettingsConstants" /* 8661 */;
import AgeGroupScreenRowProps from "AgeGroupScreenRowProps" /* 17247 */;
import SettingsAgeGroupResetAlert from "SettingsAgeGroupResetAlert" /* 17251 */;
import SettingBuilders from "SettingBuilders" /* 12315 */;
import size from "module_2" /* 2 */;

const MobileUserSettings = SettingsConstants.MobileUserSettings;
const jsx = Fragment.jsx;
const obj = {
  useTitle() {
    const intl = intl2.intl;
    return intl.string(_modDef3719["bD//cU"]);
  },
  parent: MobileUserSettings.ACCOUNT_AGE_GROUP_ASSIGNED_ADULT,
  useDescription() {
    const intl = intl2.intl;
    return intl.string(_modDef3719.Gn0SAj);
  },
  onPress() {
    SettingsAgeGroupResetAlert.default;
    const openAlert = useAlertStore.openAlert;
    useAlertStore;
    openAlert(SettingsAgeGroupResetAlert.SETTINGS_AGE_GROUP_RESET_ALERT_ID, <_default />);
  },
  withArrow: true,
  usePredicate: AgeGroupScreenRowProps.useShowAssignedAdultAgeGroupRow
};
const pressable = SettingBuilders.createPressable(obj);
const result = size.fileFinishedImporting("modules/user_settings/defs/native/AgeGroupResetSetting.tsx");

export default pressable;
