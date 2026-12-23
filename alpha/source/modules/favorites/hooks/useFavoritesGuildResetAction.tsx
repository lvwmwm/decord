// Module ID: 18868
// Function ID: 18869
// Name: useFavoritesGuildResetAction
// Dependencies: [19, 5765, 1071, 5224, 5599, 1100, 10996, 1114, 4075, 2]
// Exports: default

// Module 18868 (useFavoritesGuildResetAction)
import Constants from "Constants" /* 1071 */;
import router_utils from "router_utils" /* 1100 */;
import intl3 from "intl" /* 1114 */;
import _modDef4075 from "module_4075" /* 4075 */;
import UserSettings from "UserSettings" /* 5224 */;
import FavoritesUtils from "FavoritesUtils" /* 5599 */;
import FavoritesActionCreators from "FavoritesActionCreators" /* 10996 */;
import react from "react" /* 19 */;
import SelectedGuildStore from "SelectedGuildStore" /* 5765 */;
import size from "module_2" /* 2 */;

const Routes = Constants.Routes;
const result = size.fileFinishedImporting("modules/favorites/hooks/useFavoritesGuildResetAction.tsx");

export default function useFavoritesGuildResetAction() {
  let callback;
  let constants;
  let guildId;
  let intl;
  let intl2;
  const DeveloperMode = UserSettings.DeveloperMode;
  const setting = DeveloperMode.useSetting();
  let obj = { isAvailable: setting, label: intl.string(_modDef4075.YkET6R), subLabel: intl2.string(_modDef4075.ZzcwNk), perform: callback };
  callback = react.useCallback(() => {
    const obj = FavoritesUtils;
    if (obj.isFavoritesGuildId(guildId.getGuildId())) {
      const tmpResult = router_utils;
      tmpResult.transitionTo(constants.ME);
    }
    const tmpResult2 = FavoritesActionCreators;
    tmpResult2.resetFavoritesGuild();
  }, []);
  intl = intl3.intl;
  intl2 = intl3.intl;
  return obj;
};
