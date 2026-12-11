// Module ID: 17447
// Function ID: 17448
// Name: FavoritesGuildToggleSetting
// Dependencies: [8475, 11856, 1113, 3959, 17448, 10785, 2]

// Module 17447 (FavoritesGuildToggleSetting)
import intl2 from "intl" /* 1113 */;
import _modDef3959 from "module_3959" /* 3959 */;
import SettingsConstants from "SettingsConstants" /* 8475 */;
import FavoritesActionCreators from "FavoritesActionCreators" /* 10785 */;
import useIsFavoritesGuildVisibleDefault from "useIsFavoritesGuildVisible" /* 17448 */;
import SettingBuilders from "SettingBuilders" /* 11856 */;
import size from "module_2" /* 2 */;

const MobileUserSettings = SettingsConstants.MobileUserSettings;
const obj = {
  useTitle() {
    const intl = intl2.intl;
    return intl.string(_modDef3959.OT1NK5);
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
