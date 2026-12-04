// Module ID: 16301
// Function ID: 16302
// Name: AgeGroupResetSetting
// Dependencies: [9614, 21, 12030, 1112, 3519, 16302, 6106, 16298, 2]

// Module 16301 (AgeGroupResetSetting)
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1112 */;
import _modDef3519 from "module_3519" /* 3519 */;
import useAlertStore from "useAlertStore" /* 6106 */;
import SettingsConstants from "SettingsConstants" /* 9614 */;
import AgeGroupScreenRowProps from "AgeGroupScreenRowProps" /* 16298 */;
import SettingsAgeGroupResetAlert from "SettingsAgeGroupResetAlert" /* 16302 */;
import SettingBuilders from "SettingBuilders" /* 12030 */;
import size from "module_2" /* 2 */;

const MobileUserSettings = SettingsConstants.MobileUserSettings;
const jsx = Fragment.jsx;
const obj = {
  useTitle() {
    const intl = intl2.intl;
    return intl.string(_modDef3519["bD//cU"]);
  },
  parent: MobileUserSettings.ACCOUNT_AGE_GROUP_ASSIGNED_ADULT,
  useDescription() {
    const intl = intl2.intl;
    return intl.string(_modDef3519.Gn0SAj);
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
