// Module ID: 18509
// Function ID: 18510
// Name: NotifyFriendsOnCustomStatusUpdateSetting
// Dependencies: [8558, 12148, 1114, 3170, 5127, 18510, 18511, 2]

// Module 18509 (NotifyFriendsOnCustomStatusUpdateSetting)
import intl2 from "intl" /* 1114 */;
import _modDef3170 from "module_3170" /* 3170 */;
import UserSettings from "UserSettings" /* 5127 */;
import SettingsConstants from "SettingsConstants" /* 8558 */;
import NotifyFriendsOnCustomStatusUpdateUtils from "NotifyFriendsOnCustomStatusUpdateUtils" /* 18510 */;
import NotifyFriendsOnCustomStatusUpdateExperiment from "NotifyFriendsOnCustomStatusUpdateExperiment" /* 18511 */;
import SettingBuilders from "SettingBuilders" /* 12148 */;
import size from "module_2" /* 2 */;

const MobileUserSettings = SettingsConstants.MobileUserSettings;
let obj = {
  useTitle() {
    const intl = intl2.intl;
    return intl.string(_modDef3170.AOUyrx);
  },
  useDescription() {
    const intl = intl2.intl;
    return intl.string(_modDef3170.bZ094C);
  },
  parent: MobileUserSettings.CONTENT_AND_SOCIAL_DISCORD,
  useValue: UserSettings.NotifyFriendsOnCustomStatusUpdate.useSetting,
  onValueChange: NotifyFriendsOnCustomStatusUpdateUtils.onNotifyFriendsOnCustomStatusUpdateSettingsChanged,
  usePredicate() {
    const obj = NotifyFriendsOnCustomStatusUpdateExperiment;
    return obj.useNotifyFriendsOnCustomStatusUpdateExperiment("NotifyFriendsOnCustomStatusUpdateSetting");
  }
};
const toggle = SettingBuilders.createToggle(obj);
const result = size.fileFinishedImporting("modules/user_settings/defs/native/NotifyFriendsOnCustomStatusUpdateSetting.tsx");

export default toggle;
