// Module ID: 17602
// Function ID: 17603
// Name: FavoritesGuildToggleSetting
// Dependencies: [8561, 11960, 1114, 4031, 17603, 10879, 2]

// Module 17602 (FavoritesGuildToggleSetting)
import intl2 from "intl" /* 1114 */;
import _modDef4031 from "module_4031" /* 4031 */;
import SettingsConstants from "SettingsConstants" /* 8561 */;
import FavoritesActionCreators from "FavoritesActionCreators" /* 10879 */;
import useIsFavoritesGuildVisibleDefault from "useIsFavoritesGuildVisible" /* 17603 */;
import SettingBuilders from "SettingBuilders" /* 11960 */;
import size from "module_2" /* 2 */;

const MobileUserSettings = SettingsConstants.MobileUserSettings;
const obj = {
  useTitle() {
    const intl = intl2.intl;
    return intl.string(_modDef4031.OT1NK5);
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
