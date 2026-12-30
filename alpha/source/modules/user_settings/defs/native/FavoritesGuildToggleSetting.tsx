// Module ID: 18035
// Function ID: 18036
// Name: FavoritesGuildToggleSetting
// Dependencies: [8658, 12411, 1114, 4077, 18036, 11000, 2]

// Module 18035 (FavoritesGuildToggleSetting)
import intl2 from "intl" /* 1114 */;
import _modDef4077 from "module_4077" /* 4077 */;
import SettingsConstants from "SettingsConstants" /* 8658 */;
import FavoritesActionCreators from "FavoritesActionCreators" /* 11000 */;
import useIsFavoritesGuildVisibleDefault from "useIsFavoritesGuildVisible" /* 18036 */;
import SettingBuilders from "SettingBuilders" /* 12411 */;
import size from "module_2" /* 2 */;

const MobileUserSettings = SettingsConstants.MobileUserSettings;
const obj = {
  useTitle() {
    const intl = intl2.intl;
    return intl.string(_modDef4077.OT1NK5);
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
