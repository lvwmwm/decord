// Module ID: 17402
// Function ID: 17403
// Name: FavoritesGuildToggleSetting
// Dependencies: [8439, 11818, 1113, 3925, 17403, 10749, 2]

// Module 17402 (FavoritesGuildToggleSetting)
import intl2 from "intl" /* 1113 */;
import _modDef3925 from "module_3925" /* 3925 */;
import SettingsConstants from "SettingsConstants" /* 8439 */;
import FavoritesActionCreators from "FavoritesActionCreators" /* 10749 */;
import useIsFavoritesGuildVisibleDefault from "useIsFavoritesGuildVisible" /* 17403 */;
import SettingBuilders from "SettingBuilders" /* 11818 */;
import size from "module_2" /* 2 */;

const MobileUserSettings = SettingsConstants.MobileUserSettings;
const obj = {
  useTitle() {
    const intl = intl2.intl;
    return intl.string(_modDef3925.OT1NK5);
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
