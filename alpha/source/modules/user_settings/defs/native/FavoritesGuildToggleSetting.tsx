// Module ID: 17382
// Function ID: 17383
// Name: FavoritesGuildToggleSetting
// Dependencies: [8424, 11785, 1113, 3922, 17383, 10736, 2]

// Module 17382 (FavoritesGuildToggleSetting)
import intl2 from "intl" /* 1113 */;
import _modDef3922 from "module_3922" /* 3922 */;
import SettingsConstants from "SettingsConstants" /* 8424 */;
import FavoritesActionCreators from "FavoritesActionCreators" /* 10736 */;
import useIsFavoritesGuildVisibleDefault from "useIsFavoritesGuildVisible" /* 17383 */;
import SettingBuilders from "SettingBuilders" /* 11785 */;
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
