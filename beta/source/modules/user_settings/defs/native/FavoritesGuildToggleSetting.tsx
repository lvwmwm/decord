// Module ID: 17939
// Function ID: 17940
// Name: FavoritesGuildToggleSetting
// Dependencies: [8656, 12305, 1114, 4075, 17940, 10996, 2]

// Module 17939 (FavoritesGuildToggleSetting)
import intl2 from "intl" /* 1114 */;
import _modDef4075 from "module_4075" /* 4075 */;
import SettingsConstants from "SettingsConstants" /* 8656 */;
import FavoritesActionCreators from "FavoritesActionCreators" /* 10996 */;
import useIsFavoritesGuildVisibleDefault from "useIsFavoritesGuildVisible" /* 17940 */;
import SettingBuilders from "SettingBuilders" /* 12305 */;
import size from "module_2" /* 2 */;

const MobileUserSettings = SettingsConstants.MobileUserSettings;
const obj = {
  useTitle() {
    const intl = intl2.intl;
    return intl.string(_modDef4075.OT1NK5);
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
