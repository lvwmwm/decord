// Module ID: 18726
// Function ID: 18727
// Name: NotifyServerMembersOnGoLiveSetting
// Dependencies: [8658, 12411, 1114, 3235, 5226, 18727, 2]

// Module 18726 (NotifyServerMembersOnGoLiveSetting)
import intl2 from "intl" /* 1114 */;
import _modDef3235 from "module_3235" /* 3235 */;
import UserSettings from "UserSettings" /* 5226 */;
import SettingsConstants from "SettingsConstants" /* 8658 */;
import go_live_GoLiveNotificationUtils from "go_live/GoLiveNotificationUtils" /* 18727 */;
import SettingBuilders from "SettingBuilders" /* 12411 */;
import size from "module_2" /* 2 */;

const MobileUserSettings = SettingsConstants.MobileUserSettings;
const obj = {
  useTitle() {
    const intl = intl2.intl;
    return intl.string(_modDef3235["9l5u6A"]);
  },
  useDescription() {
    const intl = intl2.intl;
    return intl.string(_modDef3235.QcmgBF);
  },
  parent: MobileUserSettings.CONTENT_AND_SOCIAL_DISCORD,
  useValue: UserSettings.NotifyServerMembersOnGoLive.useSetting,
  onValueChange: go_live_GoLiveNotificationUtils.onNotifyServerMembersOnGoLiveSettingsChanged
};
const toggle = SettingBuilders.createToggle(obj);
const result = size.fileFinishedImporting("modules/user_settings/defs/native/NotifyServerMembersOnGoLiveSetting.tsx");

export default toggle;
