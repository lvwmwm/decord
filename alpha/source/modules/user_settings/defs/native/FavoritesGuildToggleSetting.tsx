// Module ID: 17953
// Function ID: 17954
// Name: FavoritesGuildToggleSetting
// Dependencies: [8660, 12313, 1114, 4077, 17954, 11001, 2]

// Module 17953 (FavoritesGuildToggleSetting)
import intl2 from "intl" /* 1114 */;
import _modDef4077 from "module_4077" /* 4077 */;
import SettingsConstants from "SettingsConstants" /* 8660 */;
import FavoritesActionCreators from "FavoritesActionCreators" /* 11001 */;
import useIsFavoritesGuildVisibleDefault from "useIsFavoritesGuildVisible" /* 17954 */;
import SettingBuilders from "SettingBuilders" /* 12313 */;
import size from "module_2" /* 2 */;

const MobileUserSettings = SettingsConstants.MobileUserSettings;
const obj = {
  useTitle() {
    const intl = intl2.intl;
    return intl.string(_modDef4077.OT1NK5);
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
