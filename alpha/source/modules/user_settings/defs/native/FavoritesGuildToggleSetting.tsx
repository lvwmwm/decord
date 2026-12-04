// Module ID: 17239
// Function ID: 17240
// Name: FavoritesGuildToggleSetting
// Dependencies: [8444, 11686, 1113, 3952, 17240, 10639, 2]

// Module 17239 (FavoritesGuildToggleSetting)
import intl2 from "intl" /* 1113 */;
import _modDef3952 from "module_3952" /* 3952 */;
import SettingsConstants from "SettingsConstants" /* 8444 */;
import FavoritesActionCreators from "FavoritesActionCreators" /* 10639 */;
import useIsFavoritesGuildVisibleDefault from "useIsFavoritesGuildVisible" /* 17240 */;
import SettingBuilders from "SettingBuilders" /* 11686 */;
import size from "module_2" /* 2 */;

const MobileUserSettings = SettingsConstants.MobileUserSettings;
const obj = {
  useTitle() {
    const intl = intl2.intl;
    return intl.string(_modDef3952.OT1NK5);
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
