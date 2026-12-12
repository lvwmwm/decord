// Module ID: 18432
// Function ID: 18433
// Name: useFavoritesGuildResetAction
// Dependencies: [19, 5276, 1071, 5068, 5118, 1099, 10802, 1113, 3961, 2]
// Exports: default

// Module 18432 (useFavoritesGuildResetAction)
import Constants from "Constants" /* 1071 */;
import router_utils from "router_utils" /* 1099 */;
import intl3 from "intl" /* 1113 */;
import _modDef3961 from "module_3961" /* 3961 */;
import UserSettings from "UserSettings" /* 5068 */;
import FavoritesUtils from "FavoritesUtils" /* 5118 */;
import FavoritesActionCreators from "FavoritesActionCreators" /* 10802 */;
import react from "react" /* 19 */;
import SelectedGuildStore from "SelectedGuildStore" /* 5276 */;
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
  let obj = { isAvailable: setting, label: intl.string(_modDef3961.YkET6R), subLabel: intl2.string(_modDef3961.ZzcwNk), perform: callback };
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
