// Module ID: 17048
// Function ID: 17049
// Name: AgeGroupResetSetting
// Dependencies: [8586, 21, 11993, 1114, 3684, 17049, 5777, 17045, 2]

// Module 17048 (AgeGroupResetSetting)
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1114 */;
import _modDef3684 from "module_3684" /* 3684 */;
import useAlertStore from "useAlertStore" /* 5777 */;
import SettingsConstants from "SettingsConstants" /* 8586 */;
import AgeGroupScreenRowProps from "AgeGroupScreenRowProps" /* 17045 */;
import SettingsAgeGroupResetAlert from "SettingsAgeGroupResetAlert" /* 17049 */;
import SettingBuilders from "SettingBuilders" /* 11993 */;
import size from "module_2" /* 2 */;

const MobileUserSettings = SettingsConstants.MobileUserSettings;
const jsx = Fragment.jsx;
const obj = {
  useTitle() {
    const intl = intl2.intl;
    return intl.string(_modDef3684["bD//cU"]);
  },
  parent: MobileUserSettings.ACCOUNT_AGE_GROUP_ASSIGNED_ADULT,
  useDescription() {
    const intl = intl2.intl;
    return intl.string(_modDef3684.Gn0SAj);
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
