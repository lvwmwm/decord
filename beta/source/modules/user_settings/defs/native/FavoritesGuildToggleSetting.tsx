// Module ID: 16952
// Function ID: 16953
// Name: FavoritesGuildToggleSetting
// Dependencies: [9556, 11972, 1112, 3858, 16953, 10743, 2]

// Module 16952 (FavoritesGuildToggleSetting)
import intl2 from "intl" /* 1112 */;
import _modDef3858 from "module_3858" /* 3858 */;
import SettingsConstants from "SettingsConstants" /* 9556 */;
import FavoritesActionCreators from "FavoritesActionCreators" /* 10743 */;
import useIsFavoritesGuildVisibleDefault from "useIsFavoritesGuildVisible" /* 16953 */;
import SettingBuilders from "SettingBuilders" /* 11972 */;
import size from "module_2" /* 2 */;

const MobileUserSettings = SettingsConstants.MobileUserSettings;
const obj = {
  useTitle() {
    const intl = intl2.intl;
    return intl.string(_modDef3858.OT1NK5);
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
