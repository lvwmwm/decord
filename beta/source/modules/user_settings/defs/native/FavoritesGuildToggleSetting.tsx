// Module ID: 17009
// Function ID: 17010
// Name: FavoritesGuildToggleSetting
// Dependencies: [9614, 12030, 1112, 3877, 17010, 10801, 2]

// Module 17009 (FavoritesGuildToggleSetting)
import intl2 from "intl" /* 1112 */;
import _modDef3877 from "module_3877" /* 3877 */;
import SettingsConstants from "SettingsConstants" /* 9614 */;
import FavoritesActionCreators from "FavoritesActionCreators" /* 10801 */;
import useIsFavoritesGuildVisibleDefault from "useIsFavoritesGuildVisible" /* 17010 */;
import SettingBuilders from "SettingBuilders" /* 12030 */;
import size from "module_2" /* 2 */;

const MobileUserSettings = SettingsConstants.MobileUserSettings;
const obj = {
  useTitle() {
    const intl = intl2.intl;
    return intl.string(_modDef3877.OT1NK5);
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
