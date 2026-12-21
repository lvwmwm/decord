// Module ID: 17112
// Function ID: 17113
// Name: AgeGroupResetSetting
// Dependencies: [8558, 21, 12191, 1114, 3654, 17113, 5749, 17109, 2]

// Module 17112 (AgeGroupResetSetting)
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1114 */;
import _modDef3654 from "module_3654" /* 3654 */;
import useAlertStore from "useAlertStore" /* 5749 */;
import SettingsConstants from "SettingsConstants" /* 8558 */;
import AgeGroupScreenRowProps from "AgeGroupScreenRowProps" /* 17109 */;
import SettingsAgeGroupResetAlert from "SettingsAgeGroupResetAlert" /* 17113 */;
import SettingBuilders from "SettingBuilders" /* 12191 */;
import size from "module_2" /* 2 */;

const MobileUserSettings = SettingsConstants.MobileUserSettings;
const jsx = Fragment.jsx;
const obj = {
  useTitle() {
    const intl = intl2.intl;
    return intl.string(_modDef3654["bD//cU"]);
  },
  parent: MobileUserSettings.ACCOUNT_AGE_GROUP_ASSIGNED_ADULT,
  useDescription() {
    const intl = intl2.intl;
    return intl.string(_modDef3654.Gn0SAj);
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
