// Module ID: 16763
// Function ID: 16764
// Name: AgeGroupResetSetting
// Dependencies: [8480, 21, 11869, 1113, 3603, 16764, 5684, 16760, 2]

// Module 16763 (AgeGroupResetSetting)
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1113 */;
import _modDef3603 from "module_3603" /* 3603 */;
import useAlertStore from "useAlertStore" /* 5684 */;
import SettingsConstants from "SettingsConstants" /* 8480 */;
import AgeGroupScreenRowProps from "AgeGroupScreenRowProps" /* 16760 */;
import SettingsAgeGroupResetAlert from "SettingsAgeGroupResetAlert" /* 16764 */;
import SettingBuilders from "SettingBuilders" /* 11869 */;
import size from "module_2" /* 2 */;

const MobileUserSettings = SettingsConstants.MobileUserSettings;
const jsx = Fragment.jsx;
const obj = {
  useTitle() {
    const intl = intl2.intl;
    return intl.string(_modDef3603["bD//cU"]);
  },
  parent: MobileUserSettings.ACCOUNT_AGE_GROUP_ASSIGNED_ADULT,
  useDescription() {
    const intl = intl2.intl;
    return intl.string(_modDef3603.Gn0SAj);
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
