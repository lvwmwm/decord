// Module ID: 16887
// Function ID: 16888
// Name: AgeGroupResetSetting
// Dependencies: [8561, 21, 11960, 1114, 3673, 16888, 5753, 16884, 2]

// Module 16887 (AgeGroupResetSetting)
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1114 */;
import _modDef3673 from "module_3673" /* 3673 */;
import useAlertStore from "useAlertStore" /* 5753 */;
import SettingsConstants from "SettingsConstants" /* 8561 */;
import AgeGroupScreenRowProps from "AgeGroupScreenRowProps" /* 16884 */;
import SettingsAgeGroupResetAlert from "SettingsAgeGroupResetAlert" /* 16888 */;
import SettingBuilders from "SettingBuilders" /* 11960 */;
import size from "module_2" /* 2 */;

const MobileUserSettings = SettingsConstants.MobileUserSettings;
const jsx = Fragment.jsx;
const obj = {
  useTitle() {
    const intl = intl2.intl;
    return intl.string(_modDef3673["bD//cU"]);
  },
  parent: MobileUserSettings.ACCOUNT_AGE_GROUP_ASSIGNED_ADULT,
  useDescription() {
    const intl = intl2.intl;
    return intl.string(_modDef3673.Gn0SAj);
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
