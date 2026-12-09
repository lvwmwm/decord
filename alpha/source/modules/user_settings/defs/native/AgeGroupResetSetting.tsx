// Module ID: 16701
// Function ID: 16702
// Name: AgeGroupResetSetting
// Dependencies: [8439, 21, 11818, 1113, 3567, 16702, 5647, 16698, 2]

// Module 16701 (AgeGroupResetSetting)
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1113 */;
import _modDef3567 from "module_3567" /* 3567 */;
import useAlertStore from "useAlertStore" /* 5647 */;
import SettingsConstants from "SettingsConstants" /* 8439 */;
import AgeGroupScreenRowProps from "AgeGroupScreenRowProps" /* 16698 */;
import SettingsAgeGroupResetAlert from "SettingsAgeGroupResetAlert" /* 16702 */;
import SettingBuilders from "SettingBuilders" /* 11818 */;
import size from "module_2" /* 2 */;

const MobileUserSettings = SettingsConstants.MobileUserSettings;
const jsx = Fragment.jsx;
const obj = {
  useTitle() {
    const intl = intl2.intl;
    return intl.string(_modDef3567["bD//cU"]);
  },
  parent: MobileUserSettings.ACCOUNT_AGE_GROUP_ASSIGNED_ADULT,
  useDescription() {
    const intl = intl2.intl;
    return intl.string(_modDef3567.Gn0SAj);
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
