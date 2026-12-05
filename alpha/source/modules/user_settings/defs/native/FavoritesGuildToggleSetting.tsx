// Module ID: 17319
// Function ID: 17320
// Name: FavoritesGuildToggleSetting
// Dependencies: [8416, 11739, 1113, 3920, 17320, 10690, 2]

// Module 17319 (FavoritesGuildToggleSetting)
import intl2 from "intl" /* 1113 */;
import _modDef3920 from "module_3920" /* 3920 */;
import SettingsConstants from "SettingsConstants" /* 8416 */;
import FavoritesActionCreators from "FavoritesActionCreators" /* 10690 */;
import useIsFavoritesGuildVisibleDefault from "useIsFavoritesGuildVisible" /* 17320 */;
import SettingBuilders from "SettingBuilders" /* 11739 */;
import size from "module_2" /* 2 */;

const MobileUserSettings = SettingsConstants.MobileUserSettings;
const obj = {
  useTitle() {
    const intl = intl2.intl;
    return intl.string(_modDef3920.OT1NK5);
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
