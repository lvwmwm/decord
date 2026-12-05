// Module ID: 16604
// Function ID: 16605
// Name: AgeGroupResetSetting
// Dependencies: [8416, 21, 11739, 1113, 3562, 16605, 5629, 16601, 2]

// Module 16604 (AgeGroupResetSetting)
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1113 */;
import _modDef3562 from "module_3562" /* 3562 */;
import useAlertStore from "useAlertStore" /* 5629 */;
import SettingsConstants from "SettingsConstants" /* 8416 */;
import AgeGroupScreenRowProps from "AgeGroupScreenRowProps" /* 16601 */;
import SettingsAgeGroupResetAlert from "SettingsAgeGroupResetAlert" /* 16605 */;
import SettingBuilders from "SettingBuilders" /* 11739 */;
import size from "module_2" /* 2 */;

const MobileUserSettings = SettingsConstants.MobileUserSettings;
const jsx = Fragment.jsx;
const obj = {
  useTitle() {
    const intl = intl2.intl;
    return intl.string(_modDef3562["bD//cU"]);
  },
  parent: MobileUserSettings.ACCOUNT_AGE_GROUP_ASSIGNED_ADULT,
  useDescription() {
    const intl = intl2.intl;
    return intl.string(_modDef3562.Gn0SAj);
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
