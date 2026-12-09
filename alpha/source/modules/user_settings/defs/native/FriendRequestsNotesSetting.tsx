// Module ID: 18078
// Function ID: 18079
// Name: FriendRequestsNotesSetting
// Dependencies: [8439, 11818, 1113, 15891, 5028, 2]

// Module 18078 (FriendRequestsNotesSetting)
import intl2 from "intl" /* 1113 */;
import UserSettings from "UserSettings" /* 5028 */;
import SettingsConstants from "SettingsConstants" /* 8439 */;
import HideFriendRequestNotesUtils from "HideFriendRequestNotesUtils" /* 15891 */;
import SettingBuilders from "SettingBuilders" /* 11818 */;
import size from "module_2" /* 2 */;

const MobileUserSettings = SettingsConstants.MobileUserSettings;
let obj = {
  useTitle() {
    const intl = intl2.intl;
    return intl.string(intl2.t.UVl5Hz);
  },
  parent: MobileUserSettings.CONTENT_AND_SOCIAL_DISCORD,
  useValue() {
    const obj = HideFriendRequestNotesUtils;
    return !obj.useHideFriendRequestNotes();
  },
  onValueChange(arg0) {
    const HideFriendRequestNotes = UserSettings.HideFriendRequestNotes;
    return HideFriendRequestNotes.updateSetting(!arg0);
  }
};
const toggle = SettingBuilders.createToggle(obj);
const result = size.fileFinishedImporting("modules/user_settings/defs/native/FriendRequestsNotesSetting.tsx");

export default toggle;
