// Module ID: 16531
// Function ID: 16532
// Name: AgeGroupResetSetting
// Dependencies: [8445, 21, 11687, 1113, 3594, 16532, 5658, 16528, 2]

// Module 16531 (AgeGroupResetSetting)
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1113 */;
import _modDef3594 from "module_3594" /* 3594 */;
import useAlertStore from "useAlertStore" /* 5658 */;
import SettingsConstants from "SettingsConstants" /* 8445 */;
import AgeGroupScreenRowProps from "AgeGroupScreenRowProps" /* 16528 */;
import SettingsAgeGroupResetAlert from "SettingsAgeGroupResetAlert" /* 16532 */;
import SettingBuilders from "SettingBuilders" /* 11687 */;
import size from "module_2" /* 2 */;

const MobileUserSettings = SettingsConstants.MobileUserSettings;
const jsx = Fragment.jsx;
const obj = {
  useTitle() {
    const intl = intl2.intl;
    return intl.string(_modDef3594["bD//cU"]);
  },
  parent: MobileUserSettings.ACCOUNT_AGE_GROUP_ASSIGNED_ADULT,
  useDescription() {
    const intl = intl2.intl;
    return intl.string(_modDef3594.Gn0SAj);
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
