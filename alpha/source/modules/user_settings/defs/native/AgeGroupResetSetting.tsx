// Module ID: 16744
// Function ID: 16745
// Name: AgeGroupResetSetting
// Dependencies: [8475, 21, 11856, 1113, 3601, 16745, 5681, 16741, 2]

// Module 16744 (AgeGroupResetSetting)
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1113 */;
import _modDef3601 from "module_3601" /* 3601 */;
import useAlertStore from "useAlertStore" /* 5681 */;
import SettingsConstants from "SettingsConstants" /* 8475 */;
import AgeGroupScreenRowProps from "AgeGroupScreenRowProps" /* 16741 */;
import SettingsAgeGroupResetAlert from "SettingsAgeGroupResetAlert" /* 16745 */;
import SettingBuilders from "SettingBuilders" /* 11856 */;
import size from "module_2" /* 2 */;

const MobileUserSettings = SettingsConstants.MobileUserSettings;
const jsx = Fragment.jsx;
const obj = {
  useTitle() {
    const intl = intl2.intl;
    return intl.string(_modDef3601["bD//cU"]);
  },
  parent: MobileUserSettings.ACCOUNT_AGE_GROUP_ASSIGNED_ADULT,
  useDescription() {
    const intl = intl2.intl;
    return intl.string(_modDef3601.Gn0SAj);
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
