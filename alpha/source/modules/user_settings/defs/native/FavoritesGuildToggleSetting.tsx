// Module ID: 17759
// Function ID: 17760
// Name: FavoritesGuildToggleSetting
// Dependencies: [8586, 11993, 1114, 4042, 17760, 10910, 2]

// Module 17759 (FavoritesGuildToggleSetting)
import intl2 from "intl" /* 1114 */;
import _modDef4042 from "module_4042" /* 4042 */;
import SettingsConstants from "SettingsConstants" /* 8586 */;
import FavoritesActionCreators from "FavoritesActionCreators" /* 10910 */;
import useIsFavoritesGuildVisibleDefault from "useIsFavoritesGuildVisible" /* 17760 */;
import SettingBuilders from "SettingBuilders" /* 11993 */;
import size from "module_2" /* 2 */;

const MobileUserSettings = SettingsConstants.MobileUserSettings;
const obj = {
  useTitle() {
    const intl = intl2.intl;
    return intl.string(_modDef4042.OT1NK5);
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
