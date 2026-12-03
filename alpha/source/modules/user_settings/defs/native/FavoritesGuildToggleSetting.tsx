// Module ID: 17176
// Function ID: 17177
// Name: FavoritesGuildToggleSetting
// Dependencies: [8379, 11619, 1112, 3938, 17177, 10573, 2]

// Module 17176 (FavoritesGuildToggleSetting)
import intl2 from "intl" /* 1112 */;
import _modDef3938 from "module_3938" /* 3938 */;
import SettingsConstants from "SettingsConstants" /* 8379 */;
import FavoritesActionCreators from "FavoritesActionCreators" /* 10573 */;
import useIsFavoritesGuildVisibleDefault from "useIsFavoritesGuildVisible" /* 17177 */;
import SettingBuilders from "SettingBuilders" /* 11619 */;
import size from "module_2" /* 2 */;

const MobileUserSettings = SettingsConstants.MobileUserSettings;
const obj = {
  useTitle() {
    const intl = intl2.intl;
    return intl.string(_modDef3938.OT1NK5);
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
