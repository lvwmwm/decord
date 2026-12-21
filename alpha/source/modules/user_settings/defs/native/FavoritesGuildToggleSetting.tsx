// Module ID: 17824
// Function ID: 17825
// Name: FavoritesGuildToggleSetting
// Dependencies: [8558, 12191, 1114, 4012, 17825, 10883, 2]

// Module 17824 (FavoritesGuildToggleSetting)
import intl2 from "intl" /* 1114 */;
import _modDef4012 from "module_4012" /* 4012 */;
import SettingsConstants from "SettingsConstants" /* 8558 */;
import FavoritesActionCreators from "FavoritesActionCreators" /* 10883 */;
import useIsFavoritesGuildVisibleDefault from "useIsFavoritesGuildVisible" /* 17825 */;
import SettingBuilders from "SettingBuilders" /* 12191 */;
import size from "module_2" /* 2 */;

const MobileUserSettings = SettingsConstants.MobileUserSettings;
const obj = {
  useTitle() {
    const intl = intl2.intl;
    return intl.string(_modDef4012.OT1NK5);
  },
  parent: MobileUserSettings.APPEARANCE,
  useValue() {
    return useIsFavoritesGuildVisibleDefault(false);
  },
  onValueChange: FavoritesActionCreators.setFavoritesGuildVisibilityFromSettings
};
const toggle = SettingBuilders.createToggle(obj);
const result = size.fileFinishedImporting("modules/user_settings/defs/native/FavoritesGuildToggleSetting.tsx");

export default toggle;
