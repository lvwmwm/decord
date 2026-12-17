// Module ID: 17641
// Function ID: 17642
// Name: FavoritesGuildToggleSetting
// Dependencies: [8571, 11972, 1114, 4034, 17642, 10892, 2]

// Module 17641 (FavoritesGuildToggleSetting)
import intl2 from "intl" /* 1114 */;
import _modDef4034 from "module_4034" /* 4034 */;
import SettingsConstants from "SettingsConstants" /* 8571 */;
import FavoritesActionCreators from "FavoritesActionCreators" /* 10892 */;
import useIsFavoritesGuildVisibleDefault from "useIsFavoritesGuildVisible" /* 17642 */;
import SettingBuilders from "SettingBuilders" /* 11972 */;
import size from "module_2" /* 2 */;

const MobileUserSettings = SettingsConstants.MobileUserSettings;
const obj = {
  useTitle() {
    const intl = intl2.intl;
    return intl.string(_modDef4034.OT1NK5);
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
