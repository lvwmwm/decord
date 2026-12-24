// Module ID: 17227
// Function ID: 17228
// Name: AgeGroupResetSetting
// Dependencies: [8656, 21, 12305, 1114, 3717, 17228, 5845, 17224, 2]

// Module 17227 (AgeGroupResetSetting)
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1114 */;
import _modDef3717 from "module_3717" /* 3717 */;
import useAlertStore from "useAlertStore" /* 5845 */;
import SettingsConstants from "SettingsConstants" /* 8656 */;
import AgeGroupScreenRowProps from "AgeGroupScreenRowProps" /* 17224 */;
import SettingsAgeGroupResetAlert from "SettingsAgeGroupResetAlert" /* 17228 */;
import SettingBuilders from "SettingBuilders" /* 12305 */;
import size from "module_2" /* 2 */;

const MobileUserSettings = SettingsConstants.MobileUserSettings;
const jsx = Fragment.jsx;
const obj = {
  useTitle() {
    const intl = intl2.intl;
    return intl.string(_modDef3717["bD//cU"]);
  },
  parent: MobileUserSettings.ACCOUNT_AGE_GROUP_ASSIGNED_ADULT,
  useDescription() {
    const intl = intl2.intl;
    return intl.string(_modDef3717.Gn0SAj);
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
