// Module ID: 17369
// Function ID: 17370
// Name: FavoritesGuildToggleSetting
// Dependencies: [8419, 11778, 1113, 3922, 17370, 10728, 2]

// Module 17369 (FavoritesGuildToggleSetting)
import intl2 from "intl" /* 1113 */;
import _modDef3922 from "module_3922" /* 3922 */;
import SettingsConstants from "SettingsConstants" /* 8419 */;
import FavoritesActionCreators from "FavoritesActionCreators" /* 10728 */;
import useIsFavoritesGuildVisibleDefault from "useIsFavoritesGuildVisible" /* 17370 */;
import SettingBuilders from "SettingBuilders" /* 11778 */;
import size from "module_2" /* 2 */;

const MobileUserSettings = SettingsConstants.MobileUserSettings;
const obj = {
  useTitle() {
    const intl = intl2.intl;
    return intl.string(_modDef3922.OT1NK5);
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
