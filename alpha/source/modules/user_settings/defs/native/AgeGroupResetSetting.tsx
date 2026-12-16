// Module ID: 16890
// Function ID: 16891
// Name: AgeGroupResetSetting
// Dependencies: [8561, 21, 11962, 1114, 3673, 16891, 5753, 16887, 2]

// Module 16890 (AgeGroupResetSetting)
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1114 */;
import _modDef3673 from "module_3673" /* 3673 */;
import useAlertStore from "useAlertStore" /* 5753 */;
import SettingsConstants from "SettingsConstants" /* 8561 */;
import AgeGroupScreenRowProps from "AgeGroupScreenRowProps" /* 16887 */;
import SettingsAgeGroupResetAlert from "SettingsAgeGroupResetAlert" /* 16891 */;
import SettingBuilders from "SettingBuilders" /* 11962 */;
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
