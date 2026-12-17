// Module ID: 16926
// Function ID: 16927
// Name: AgeGroupResetSetting
// Dependencies: [8571, 21, 11972, 1114, 3676, 16927, 5768, 16923, 2]

// Module 16926 (AgeGroupResetSetting)
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1114 */;
import _modDef3676 from "module_3676" /* 3676 */;
import useAlertStore from "useAlertStore" /* 5768 */;
import SettingsConstants from "SettingsConstants" /* 8571 */;
import AgeGroupScreenRowProps from "AgeGroupScreenRowProps" /* 16923 */;
import SettingsAgeGroupResetAlert from "SettingsAgeGroupResetAlert" /* 16927 */;
import SettingBuilders from "SettingBuilders" /* 11972 */;
import size from "module_2" /* 2 */;

const MobileUserSettings = SettingsConstants.MobileUserSettings;
const jsx = Fragment.jsx;
const obj = {
  useTitle() {
    const intl = intl2.intl;
    return intl.string(_modDef3676["bD//cU"]);
  },
  parent: MobileUserSettings.ACCOUNT_AGE_GROUP_ASSIGNED_ADULT,
  useDescription() {
    const intl = intl2.intl;
    return intl.string(_modDef3676.Gn0SAj);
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
