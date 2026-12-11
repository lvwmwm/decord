// Module ID: 18373
// Function ID: 18374
// Name: useFavoritesGuildResetAction
// Dependencies: [19, 5270, 1071, 5062, 5112, 1099, 10785, 1113, 3959, 2]
// Exports: default

// Module 18373 (useFavoritesGuildResetAction)
import Constants from "Constants" /* 1071 */;
import router_utils from "router_utils" /* 1099 */;
import intl3 from "intl" /* 1113 */;
import _modDef3959 from "module_3959" /* 3959 */;
import UserSettings from "UserSettings" /* 5062 */;
import FavoritesUtils from "FavoritesUtils" /* 5112 */;
import FavoritesActionCreators from "FavoritesActionCreators" /* 10785 */;
import react from "react" /* 19 */;
import SelectedGuildStore from "SelectedGuildStore" /* 5270 */;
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
  let obj = { isAvailable: setting, label: intl.string(_modDef3959.YkET6R), subLabel: intl2.string(_modDef3959.ZzcwNk), perform: callback };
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
