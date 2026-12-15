// Module ID: 17512
// Function ID: 17513
// Name: FavoritesGuildToggleSetting
// Dependencies: [8486, 11884, 1113, 3961, 17513, 10802, 2]

// Module 17512 (FavoritesGuildToggleSetting)
import intl2 from "intl" /* 1113 */;
import _modDef3961 from "module_3961" /* 3961 */;
import SettingsConstants from "SettingsConstants" /* 8486 */;
import FavoritesActionCreators from "FavoritesActionCreators" /* 10802 */;
import useIsFavoritesGuildVisibleDefault from "useIsFavoritesGuildVisible" /* 17513 */;
import SettingBuilders from "SettingBuilders" /* 11884 */;
import size from "module_2" /* 2 */;

const MobileUserSettings = SettingsConstants.MobileUserSettings;
const obj = {
  useTitle() {
    const intl = intl2.intl;
    return intl.string(_modDef3961.OT1NK5);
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
