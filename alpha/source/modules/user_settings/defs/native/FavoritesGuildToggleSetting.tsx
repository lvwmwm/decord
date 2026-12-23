// Module ID: 17941
// Function ID: 17942
// Name: FavoritesGuildToggleSetting
// Dependencies: [8658, 12307, 1114, 4077, 17942, 10998, 2]

// Module 17941 (FavoritesGuildToggleSetting)
import intl2 from "intl" /* 1114 */;
import _modDef4077 from "module_4077" /* 4077 */;
import SettingsConstants from "SettingsConstants" /* 8658 */;
import FavoritesActionCreators from "FavoritesActionCreators" /* 10998 */;
import useIsFavoritesGuildVisibleDefault from "useIsFavoritesGuildVisible" /* 17942 */;
import SettingBuilders from "SettingBuilders" /* 12307 */;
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
