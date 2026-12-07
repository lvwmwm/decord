// Module ID: 16653
// Function ID: 16654
// Name: AgeGroupResetSetting
// Dependencies: [8417, 21, 11776, 1113, 3562, 16654, 5630, 16650, 2]

// Module 16653 (AgeGroupResetSetting)
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1113 */;
import _modDef3562 from "module_3562" /* 3562 */;
import useAlertStore from "useAlertStore" /* 5630 */;
import SettingsConstants from "SettingsConstants" /* 8417 */;
import AgeGroupScreenRowProps from "AgeGroupScreenRowProps" /* 16650 */;
import SettingsAgeGroupResetAlert from "SettingsAgeGroupResetAlert" /* 16654 */;
import SettingBuilders from "SettingBuilders" /* 11776 */;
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
