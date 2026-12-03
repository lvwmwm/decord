// Module ID: 16462
// Function ID: 16463
// Name: AgeGroupResetSetting
// Dependencies: [8379, 21, 11619, 1112, 3580, 16463, 5594, 16459, 2]

// Module 16462 (AgeGroupResetSetting)
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1112 */;
import _modDef3580 from "module_3580" /* 3580 */;
import useAlertStore from "useAlertStore" /* 5594 */;
import SettingsConstants from "SettingsConstants" /* 8379 */;
import AgeGroupScreenRowProps from "AgeGroupScreenRowProps" /* 16459 */;
import SettingsAgeGroupResetAlert from "SettingsAgeGroupResetAlert" /* 16463 */;
import SettingBuilders from "SettingBuilders" /* 11619 */;
import size from "module_2" /* 2 */;

const MobileUserSettings = SettingsConstants.MobileUserSettings;
const jsx = Fragment.jsx;
const obj = {
  useTitle() {
    const intl = intl2.intl;
    return intl.string(_modDef3580["bD//cU"]);
  },
  parent: MobileUserSettings.ACCOUNT_AGE_GROUP_ASSIGNED_ADULT,
  useDescription() {
    const intl = intl2.intl;
    return intl.string(_modDef3580.Gn0SAj);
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
